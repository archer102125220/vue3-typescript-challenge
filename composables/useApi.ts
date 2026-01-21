import type { FetchOptions } from 'ofetch';

// Helper to prevent multiple refresh calls
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

export const useApi = async <T>(url: string, options: FetchOptions = {}) => {
  const { accessToken, clearAuth, setTokens, refreshToken } = useAuth();
  
  // Create a custom fetch instance with defaults and interceptors
  // Note: We use $fetch directly but with options merged, or we can use $fetch.create
  // Simplest way for Nuxt is just wrapping $fetch
  
  const defaults: FetchOptions = {
    // Base URL can be set here if needed, or use Nuxt's configured one
    baseURL: useRuntimeConfig().public.apiBase ? String(useRuntimeConfig().public.apiBase) : '/api', 
    
    onRequest({ options }) {
      if (accessToken.value) {
        const headers = new Headers(options.headers);
        headers.set('Authorization', `Bearer ${accessToken.value}`);
        options.headers = headers;
      }
    },

    async onResponseError({ response }) {
      if (response.status === 401) {
        // Handle 401
        
        // If it's the refresh endpoint itself failing, logout
        if (url.includes('/auth/refresh')) {
           clearAuth();
           return;
        }

        if (isRefreshing) {
          // If already refreshing, return a promise that resolves when refresh is done
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          }).then(() => {
             // Retry the original request
             return useApi(url, options);
          });
        }

        isRefreshing = true;

        try {
          // Attempt to refresh
          // We need to fetch the tokens. 
          // Since useAuth logic isn't fully fleshed out with API calls yet to avoid circular dep, 
          // we might need to call a refresh endpoint explicitly here or rely on useAuth if valid.
          // For now, assume a fetch to /auth/refresh
          
          const { data, error } = await useFetch('/api/auth/refresh', { method: 'POST', body: { refreshToken: refreshToken.value } });
           // Note: useFetch is specific to Vue components generally, $fetch is better for pure JS logic, 
           // but we are in a composable.
           
           // Actually, let's use $fetch for the refresh call to avoid Vue context overhead if not needed
           const refreshResponse = await $fetch<{ accessToken: string; refreshToken: string }>('/auth/refresh', {
             baseURL: defaults.baseURL,
             method: 'POST',
             body: { refreshToken: refreshToken.value }
           });

           if (refreshResponse) {
             setTokens({
                 accessToken: refreshResponse.accessToken,
                 refreshToken: refreshResponse.refreshToken
             });
             processQueue(null, refreshResponse.accessToken);
             // Retry original
             return useApi(url, options);
           } else {
             throw new Error('Refresh failed');
           }
        } catch (err: unknown) {
          processQueue(err, null);
          clearAuth();
          // Redirect to login?
          await navigateTo('/login'); // Nuxt helper
        } finally {
          isRefreshing = false;
        }
      }
    }
  };

  const params = {
    ...defaults,
    ...options,
    headers: {
      ...defaults.headers,
      ...options.headers,
    }
  };

  return $fetch<T>(url, params as unknown as Parameters<typeof $fetch>[1]);
};
