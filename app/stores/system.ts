import { defineStore } from 'pinia';

interface BrowserInfo {
  type: string;
  version: string;
  isEdge: boolean;
  isIe: boolean;
  isFirefox: boolean;
  isChrome: boolean;
  isOpera: boolean;
  isSafari: boolean;
  isAndroid: boolean;
  isIos: boolean;
  isIphone: boolean;
  isIpad: boolean;
  isStandalone: boolean;
  isDesktop: boolean;
  isWechat: boolean;
  notBroswer: boolean; // Keeping original naming for consistency or fixing? "notBrowser"
  userAgent: string;
}

interface SystemState {
  accessToken: string | null;
  loading: boolean;
}

// Helper to safely access window properties
const getUserAgent = () => (typeof window !== 'undefined' ? window.navigator?.userAgent || '' : '');

export const useSystemStore = defineStore('system', {
  state: (): SystemState => ({
    accessToken: null,
    loading: false,
  }),
  actions: {
    setAccessToken(payload: string | null) {
      this.accessToken = payload;
    },
    setLoading(payload: boolean) {
      this.loading = payload;
    },
  },
  getters: {
    browserInfo(): BrowserInfo { // Fixed typo "broswerInfo" to "browserInfo"
      const userAgent = getUserAgent().toLowerCase();

      const browserInfo: BrowserInfo = {
        type: '',
        version: '',
        isEdge: false,
        isIe: false,
        isFirefox: false,
        isChrome: false,
        isOpera: false,
        isSafari: false,
        isAndroid: false,
        isIos: false,
        isIphone: false,
        isIpad: false,
        isStandalone: false,
        isDesktop: false,
        isWechat: false,
        notBroswer: typeof window === 'undefined',
        userAgent: getUserAgent(),
      };

      if (typeof window === 'undefined') {
        return browserInfo;
      }

      browserInfo.isDesktop = ['windows nt', 'macintosh', 'x11'].some((keyword) => userAgent.includes(keyword));
      browserInfo.isAndroid = userAgent.includes('android');
      browserInfo.isIphone = userAgent.includes('iphone');
      browserInfo.isIpad = userAgent.includes('ipad');
      browserInfo.isIos = browserInfo.isIphone || browserInfo.isIpad;
      
      // Type assertion for standalone property which might not exist on Navigator type
      const nav = window.navigator as Navigator & { standalone?: boolean };
      browserInfo.isStandalone = nav.standalone === true || window.matchMedia?.('(display-mode: standalone)')?.matches === true;

      if (userAgent.match(/MicroMessenger/i)) {
        browserInfo.type = 'Wechat';
        browserInfo.version = 'N/A';
        browserInfo.isWechat = true;
      } else if (userAgent.match(/edge\/([\d.]+)/)) {
        browserInfo.type = 'Edge';
        browserInfo.version = userAgent.match(/edge\/([\d.]+)/)?.[1] || '';
        browserInfo.isEdge = true;
      } else if (
        userAgent.match(/rv:([\d.]+)\) like gecko/) ||
        userAgent.match(/msie ([\d.]+)/)
      ) {
        const _version =
          userAgent.match(/rv:([\d.]+)\) like gecko/) ||
          userAgent.match(/msie ([\d.]+)/);
          
        browserInfo.type = 'IE';
        browserInfo.version = _version?.[1] || '';
        browserInfo.isIe = true;
      } else if (userAgent.match(/firefox\/([\d.]+)/)) {
        browserInfo.type = 'Firefox';
        browserInfo.version = userAgent.match(/firefox\/([\d.]+)/)?.[1] || '';
        browserInfo.isFirefox = true;
      } else if (userAgent.match(/chrome\/([\d.]+)/)) {
        browserInfo.type = 'Chrome';
        browserInfo.version = userAgent.match(/chrome\/([\d.]+)/)?.[1] || '';
        browserInfo.isChrome = true;
      } else if (userAgent.match(/opera.([\d.]+)/)) {
        browserInfo.type = 'Opera';
        browserInfo.version = userAgent.match(/opera.([\d.]+)/)?.[1] || '';
        browserInfo.isOpera = true;
      } else if (userAgent.match(/version\/([\d.]+).*safari/)) {
        browserInfo.type = 'Safari';
        browserInfo.version = userAgent.match(/version\/([\d.]+).*safari/)?.[1] || '';
        browserInfo.isSafari = true;
      }

      return browserInfo;
    },
  },
});

export default useSystemStore;
