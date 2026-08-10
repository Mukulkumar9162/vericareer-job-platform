import { collections, readCollection, writeCollection } from "../config/db.js";
import { normalizeJob, validateJob } from "../models/jobModel.js";

export async function listJobs(req, res) {
  let jobs = await readCollection(collections.jobs);
  const {
    q = "",
    location = "",
    category = "",
    workMode = "",
    sort = "latest",
    page = "1",
    limit = "100",
  } = req.query;
  const query = String(q).trim().toLowerCase();

  if (query)
    jobs = jobs.filter((j) =>
      `${j.title} ${j.company} ${j.location} ${(j.skills || []).join(" ")}`
        .toLowerCase()
        .includes(query)
    );
  if (location)
    jobs = jobs.filter((j) =>
      String(j.location).toLowerCase().includes(String(location).toLowerCase())
    );
  if (category) jobs = jobs.filter((j) => j.category === category);
  if (workMode) jobs = jobs.filter((j) => j.workMode === workMode);

  if (sort === "title") jobs.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "salary")
    jobs.sort((a, b) =>
      String(b.salary).localeCompare(String(a.salary), undefined, {
        numeric: true,
      })
    );
  else jobs.reverse();

  const p = Math.max(1, Number(page) || 1),
    l = Math.min(100, Math.max(1, Number(limit) || 100));
  const total = jobs.length;
  res.json({
    data: jobs.slice((p - 1) * l, p * l),
    meta: { page: p, limit: l, total, pages: Math.ceil(total / l) },
  });
}
export async function getJob(req, res) {
  const jobs = await readCollection(collections.jobs);
  const item = jobs.find((j) => j.id === req.params.id);
  if (!item) return res.status(404).json({ message: "Job not found." });
  res.json(item);
}
export async function createJob(req, res) {
  const error = validateJob(req.body);
  if (error) return res.status(400).json({ message: error });
  const jobs = await readCollection(collections.jobs);
  const item = normalizeJob(
    req.body,
    `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  );
  jobs.push(item);
  await writeCollection(collections.jobs, jobs);
  res.status(201).json(item);
}
export async function updateJob(req, res) {
  const error = validateJob(req.body);
  if (error) return res.status(400).json({ message: error });
  const jobs = await readCollection(collections.jobs),
    index = jobs.findIndex((j) => j.id === req.params.id);
  if (index < 0) return res.status(404).json({ message: "Job not found." });
  jobs[index] = normalizeJob(req.body, req.params.id, jobs[index]);
  await writeCollection(collections.jobs, jobs);
  res.json(jobs[index]);
}
export async function deleteJob(req, res) {
  const jobs = await readCollection(collections.jobs),
    next = jobs.filter((j) => j.id !== req.params.id);
  if (next.length === jobs.length)
    return res.status(404).json({ message: "Job not found." });
  await writeCollection(collections.jobs, next);
  res.json({ message: "Deleted successfully." });
}
