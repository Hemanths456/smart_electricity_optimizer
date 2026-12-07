const API = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
export async function request(path, options = {}) {
  const token = localStorage.getItem('seo_token');
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
    });
  } catch {
    throw new Error(`Unable to reach the API at ${API}. Make sure the backend is running.`);
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}
