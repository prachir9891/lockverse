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
  createInquiry: async (body) => {
    try {
      return await request("/inquiries", {
        method: "POST",
        body: JSON.stringify(body)
      });
    } catch (err) {
      if (!import.meta.env.VITE_API_URL) {
        try {
          const existing = JSON.parse(localStorage.getItem("lockverse_inquiries") || "[]");
          existing.push({ ...body, savedAt: new Date().toISOString() });
          localStorage.setItem("lockverse_inquiries", JSON.stringify(existing));
        } catch {
          // Ignore storage quota / private mode restrictions
        }
        return { ok: true, offline: true, data: body };
      }
      throw err;
    }
  }
};
