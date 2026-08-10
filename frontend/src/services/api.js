const API = "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

const resource = (name) => ({
  list: (params = {}) =>
    request(
      `/${name}${
        Object.keys(params).length ? `?${new URLSearchParams(params)}` : ""
      }`
    ),
  get: (id) => request(`/${name}/${id}`),
  create: (body) =>
    request(`/${name}`, { method: "POST", body: JSON.stringify(body) }),
  update: (id, body) =>
    request(`/${name}/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  remove: (id) => request(`/${name}/${id}`, { method: "DELETE" }),
});

export const api = {
  jobs: resource("jobs"),
  companies: resource("companies"),
  applications: resource("applications"),
  users: resource("users"),
  dashboard: { stats: () => request("/dashboard/stats") },
  health: () => request("/health"),
};
