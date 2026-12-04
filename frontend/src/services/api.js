const envApiUrl = import.meta.env.VITE_API_URL;
const API_BASE =
  !import.meta.env.DEV && envApiUrl?.includes('localhost')
    ? '/api/v1'
    : envApiUrl || (import.meta.env.DEV ? 'http://localhost:5000/api/v1' : '/api/v1');

let inMemoryAccessToken = null;

export function setInMemoryAccessToken(token) {
  inMemoryAccessToken = token || null;
}

function getGuestId() {
  let id = localStorage.getItem('maison_etoffe_guest_id');
  if (!id) {
    id = 'guest_' + Math.random().toString(36).slice(2, 12);
    localStorage.setItem('maison_etoffe_guest_id', id);
  }
  return id;
}

function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : null;
}

async function rawFetch(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'x-guest-id': getGuestId(),
    ...(options.headers || {}),
  };

  if (inMemoryAccessToken) {
    headers.Authorization = `Bearer ${inMemoryAccessToken}`;
  }

  const csrf = getCookie('csrfToken');
  if (csrf && options.method && !['GET', 'HEAD'].includes(options.method.toUpperCase())) {
    headers['x-csrf-token'] = csrf;
  }

  try {
    return await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      credentials: 'include',
    });
  } catch {
    throw new Error('Unable to connect to the server. Please make sure the backend service is running.');
  }
}

let refreshPromise = null;

async function tryRefreshToken() {
  if (!refreshPromise) {
    refreshPromise = rawFetch('/auth/refresh', { method: 'POST', body: JSON.stringify({}) })
      .then(async (res) => {
        if (!res.ok) return false;
        const json = await res.json().catch(() => ({}));
        if (json.data?.accessToken) {
          setInMemoryAccessToken(json.data.accessToken);
        }
        return true;
      })
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function apiRequest(path, options = {}) {
  let res = await rawFetch(path, options);

  if (res.status === 401 && !options._retry && !path.startsWith('/auth/')) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      res = await rawFetch(path, { ...options, _retry: true });
    }
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json.message || 'API request failed');
    err.status = res.status;
    err.code = json.code;
    throw err;
  }
  return json.data;
}
