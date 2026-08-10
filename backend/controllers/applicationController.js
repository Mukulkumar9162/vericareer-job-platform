import { collections, readCollection, writeCollection } from "../config/db.js";
import {
  normalizeApplication,
  validateApplication,
} from "../models/applicationModel.js";
export async function listApplications(req, res) {
  res.json(await readCollection(collections.applications));
}
export async function getApplication(req, res) {
  const x = (await readCollection(collections.applications)).find(
    (i) => i.id === req.params.id
  );
  if (!x) return res.status(404).json({ message: "Application not found." });
  res.json(x);
}
export async function createApplication(req, res) {
  const e = validateApplication(req.body);
  if (e) return res.status(400).json({ message: e });
  const jobs = await readCollection(collections.jobs),
    job = jobs.find((j) => j.id === req.body.jobId);
  if (!job) return res.status(404).json({ message: "Job not found." });
  const apps = await readCollection(collections.applications);
  const duplicate = apps.find(
    (a) => a.jobId === job.id && a.candidate === req.body.candidate
  );
  if (duplicate)
    return res.status(409).json({ message: "Already applied to this job." });
  const x = normalizeApplication(
    { ...req.body, jobTitle: job.title, company: job.company },
    `application-${Date.now()}`
  );
  apps.push(x);
  await writeCollection(collections.applications, apps);
  res.status(201).json(x);
}
export async function updateApplication(req, res) {
  const apps = await readCollection(collections.applications),
    i = apps.findIndex((x) => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ message: "Application not found." });
  apps[i] = normalizeApplication(req.body, req.params.id, apps[i]);
  await writeCollection(collections.applications, apps);
  res.json(apps[i]);
}
export async function deleteApplication(req, res) {
  const apps = await readCollection(collections.applications),
    n = apps.filter((x) => x.id !== req.params.id);
  if (n.length === apps.length)
    return res.status(404).json({ message: "Application not found." });
  await writeCollection(collections.applications, n);
  res.json({ message: "Deleted successfully." });
}
