export function validateUser(body = {}) {
  if (!String(body.name || "").trim()) return "name is required";
  if (!String(body.email || "").trim()) return "email is required";
  return null;
}
export function normalizeUser(body, id, previous = {}) {
  return { ...previous, ...body, id };
}
