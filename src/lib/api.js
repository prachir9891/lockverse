const API_BASE = import.meta.env.VITE_API_URL || "/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error || `Request failed (${res.status})`);
  }
  return json;
}

export const api = {
  health: () => request("/health"),
  getPlans: () => request("/plans"),
  getFaqs: () => request("/faqs"),
  getPosts: () => request("/posts"),
  createInquiry: (body) =>
    request("/inquiries", { method: "POST", body: JSON.stringify(body) })
};
