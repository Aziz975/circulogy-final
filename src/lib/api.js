// All calls to the PHP backend go through here.
// By default the API lives on the same domain at /api (public_html/api on the host).
// Set VITE_API_URL only if it lives elsewhere, e.g. VITE_API_URL=https://api.example.com/api
export const API_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

// Uploaded images are stored as "/uploads/..." paths. When the API is on another
// domain, prefix them with that domain so they still load.
const ASSET_ORIGIN = /^https?:\/\//.test(API_URL) ? new URL(API_URL).origin : "";

// Builds the full URL for an API route such as "/blogs?limit=50".
// Requests go straight to index.php (?__route=...) so they work on every host,
// even when the server ignores .htaccess rewrite rules.
export const apiUrl = (route) => {
  const [path, query] = route.split("?");
  return `${API_URL}/index.php?__route=${encodeURIComponent(path).replace(/%2F/g, "/")}${query ? `&${query}` : ""}`;
};

export const assetUrl = (src) => {
  if (!src) return "";
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  if (src.startsWith("/uploads/")) return `${ASSET_ORIGIN}${src}`;
  return src;
};

async function request(path, { method = "GET", body, form } = {}) {
  const headers = {};
  // Some shared hosts block PUT/DELETE, so send them as POST + override header.
  let httpMethod = method;
  if (method === "PUT" || method === "DELETE") {
    headers["X-HTTP-Method-Override"] = method;
    httpMethod = "POST";
  }
  if (body) headers["Content-Type"] = "application/json";

  let res;
  try {
    res = await fetch(apiUrl(path), {
      method: httpMethod,
      credentials: "include", // sends/receives the httpOnly session cookie
      headers,
      body: form || (body ? JSON.stringify(body) : undefined),
    });
  } catch {
    throw new Error("Cannot reach the server. Check your connection and try again.");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(data.message || "Something went wrong. Please try again.");
    error.status = res.status;
    error.fields = data.errors;
    throw error;
  }
  return data;
}

const uploadTo = (path) => (file) => {
  const form = new FormData();
  form.append("image", file);
  return request(path, { method: "POST", form });
};

export const authApi = {
  login: (email, password) => request("/auth/login", { method: "POST", body: { email, password } }),
  logout: () => request("/auth/logout", { method: "POST" }),
  me: () => request("/auth/me"),
  // email may be omitted when signed in (the current admin is used).
  changePassword: (email, currentPassword, newPassword, confirmPassword) =>
    request("/auth/change-password", {
      method: "POST",
      body: { email, currentPassword, newPassword, confirmPassword },
    }),
};

const qs = (params = {}) => {
  const q = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== "")
  ).toString();
  return q ? `?${q}` : "";
};

export const blogApi = {
  // public site
  listPublished: (params) => request(`/blogs${qs(params)}`),
  getBySlug: (slug) => request(`/blogs/${encodeURIComponent(slug)}`),
  // admin dashboard
  adminList: (params) => request(`/admin/blogs${qs(params)}`),
  adminGet: (id) => request(`/admin/blogs/${id}`),
  create: (post) => request("/admin/blogs", { method: "POST", body: post }),
  update: (id, post) => request(`/admin/blogs/${id}`, { method: "PUT", body: post }),
  remove: (id) => request(`/admin/blogs/${id}`, { method: "DELETE" }),
  uploadImage: uploadTo("/admin/blogs/upload"),
};

export const settingsApi = {
  getPublic: () => request("/settings"),
  getPublicKey: (key) => request(`/settings?key=${encodeURIComponent(key)}`),
  adminGet: () => request("/admin/settings"),
  save: (key, value) => request(`/admin/settings/${key}`, { method: "PUT", body: value }),
  reset: (key) => request(`/admin/settings/${key}`, { method: "DELETE" }),
};

export const bannerApi = {
  listPublic: () => request("/banners"),
  adminList: () => request("/admin/banners"),
  create: (banner) => request("/admin/banners", { method: "POST", body: banner }),
  update: (id, banner) => request(`/admin/banners/${id}`, { method: "PUT", body: banner }),
  remove: (id) => request(`/admin/banners/${id}`, { method: "DELETE" }),
  uploadImage: uploadTo("/admin/banners/upload"),
};

export const categoryApi = {
  listPublic: () => request("/categories"),
  adminList: () => request("/admin/categories"),
  create: (name) => request("/admin/categories", { method: "POST", body: { name } }),
  update: (id, data) => request(`/admin/categories/${id}`, { method: "PUT", body: data }),
  remove: (id) => request(`/admin/categories/${id}`, { method: "DELETE" }),
};

export const authorApi = {
  adminList: () => request("/admin/authors"),
  create: (author) => request("/admin/authors", { method: "POST", body: author }),
  update: (id, author) => request(`/admin/authors/${id}`, { method: "PUT", body: author }),
  remove: (id) => request(`/admin/authors/${id}`, { method: "DELETE" }),
  uploadImage: uploadTo("/admin/authors/upload"),
};

export const updatesApi = {
  listPublic: (type) => request(`/updates?type=${type}`),
  adminList: () => request("/admin/updates"),
  create: (item) => request("/admin/updates", { method: "POST", body: item }),
  update: (id, item) => request(`/admin/updates/${id}`, { method: "PUT", body: item }),
  remove: (id) => request(`/admin/updates/${id}`, { method: "DELETE" }),
  uploadImage: uploadTo("/admin/updates/upload"),
};
