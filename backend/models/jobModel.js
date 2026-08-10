export function validateJob(body = {}) {
  for (const field of [
    "title",
    "location",
    "type",
    "workMode",
    "salary",
    "category",
  ]) {
    if (!String(body[field] || "").trim()) return `${field} is required`;
  }
  if (body.skills !== undefined && !Array.isArray(body.skills))
    return "skills must be an array";
  return null;
}
export function normalizeJob(body, id, previous = {}) {
  return {
    ...previous,
    ...body,
    id,
    company: body.company || previous.company || "",
    skills: Array.isArray(body.skills) ? body.skills : previous.skills || [],
    posted: body.posted || previous.posted || "just now",
    featured: Boolean(body.featured ?? previous.featured),
  };
}
