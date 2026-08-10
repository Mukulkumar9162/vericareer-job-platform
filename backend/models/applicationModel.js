export function validateApplication(body = {}) {
  for (const field of ["candidate", "jobId"]) {
    if (!String(body[field] || "").trim()) return `${field} is required`;
  }
  return null;
}
export function normalizeApplication(body, id, previous = {}) {
  return {
    ...previous,
    ...body,
    id,
    status: body.status || previous.status || "Applied",
    updatedAt: new Date().toISOString(),
  };
}
