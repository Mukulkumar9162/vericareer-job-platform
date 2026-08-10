export function validateCompany(body = {}) {
  if (!String(body.name || "").trim()) return "name is required";
  return null;
}
export function normalizeCompany(body, id, previous = {}) {
  return { ...previous, ...body, id };
}
