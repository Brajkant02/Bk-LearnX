(() => {
  const defaultApi = 'https://bk-learnx-api.onrender.com';
  const savedApi = localStorage.getItem('bk_api_base') || '';
  const isLocalPage = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const localApi = 'http://localhost:3000';
  const apiBase = (savedApi || (isLocalPage ? localApi : defaultApi)).replace(/\/$/, '');

  window.BK_CONFIG = Object.freeze({
    version: '1.3.0',
    API_BASE_URL: apiBase,
    SUPABASE_URL: 'https://sbeppnsriiivlwvfbjlv.supabase.co',
    SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_xA7o0OQ0l95Wl0Dj6VvKkQ_tHJ_Xfiy'
  });

  if (window.supabase?.createClient) {
    window.BK_SUPABASE = window.supabase.createClient(
      window.BK_CONFIG.SUPABASE_URL,
      window.BK_CONFIG.SUPABASE_PUBLISHABLE_KEY
    );
  }
})();