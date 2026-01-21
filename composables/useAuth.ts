import type { LoginResponse, User, Tokens, LoginPayload } from '~/types/auth';

export const useAuth = () => {
  const user = useState<User | null>('auth-user', () => null);
  const loggedIn = useState<boolean>('auth-logged-in', () => false);
  const accessToken = useCookie<string | null>('access-token', {
    default: () => null,
    watch: true, // Sync across tabs/windows
    maxAge: 60 * 15, // 15 mins (example short life) 
    sameSite: 'lax'
  });
  const refreshToken = useCookie<string | null>('refresh-token', {
    default: () => null,
    watch: true,
    maxAge: 60 * 60 * 24 * 7, // 7 days
    sameSite: 'lax'
  });

  const setUser = (newUser: User | null) => {
    user.value = newUser;
    loggedIn.value = !!newUser;
  };

  const setTokens = (tokens: Tokens) => {
    accessToken.value = tokens.accessToken;
    refreshToken.value = tokens.refreshToken;
  };

  const clearAuth = () => {
    user.value = null;
    loggedIn.value = false;
    accessToken.value = null;
    refreshToken.value = null;
  };

  // Login usually involves an API call, but we might keep the "API call" logic in the component or useApi,
  // and keep this composable focused on STATE. 
  // However, the plan said "login(credentials): Calls login API".
  // So I'll inject the API client here or use $fetch directly (better to use our new useApi later).
  // For now, I'll return the methods to MANAGE the state, and potentially the action to login if I can circular dep check.
  // Best practice: Composable manages state. API helper calls API. 
  // Let's implement the state management actions first.

  const login = async (credentials: LoginPayload) => {
    // Fake login: validation check only
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(credentials.username)) {
      throw { data: { message: 'Invalid email format' } };
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockResponse: LoginResponse = {
      user: {
        id: 'mock-id',
        username: credentials.username,
        email: credentials.username,
        avatar: 'https://i.pravatar.cc/150'
      },
      tokens: {
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token'
      }
    };

    setTokens(mockResponse.tokens);
    setUser(mockResponse.user);
    return mockResponse;
  };

  const logout = async () => {
    // Fake logout
    clearAuth();
    navigateTo('/');
  };

  // Optional: Fetch user profile if needed (e.g. on page load)
  const fetchUser = async () => {
    try {
      const user = await useApi<User>('/api/auth/me');
      setUser(user);
    } catch (e) {
       clearAuth();
    }
  };

  return {
    user,
    loggedIn,
    accessToken,
    refreshToken,
    setUser,
    setTokens,
    clearAuth,
    login,
    logout,
    fetchUser
  };
};
