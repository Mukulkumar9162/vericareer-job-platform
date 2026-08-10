import { collections, readCollection } from "../config/db.js";
export async function stats(req, res) {
  const [jobs, companies, applications] = await Promise.all([
    readCollection(collections.jobs),
    readCollection(collections.companies),
    readCollection(collections.applications),
  ]);
  res.json({
    activeJobs: jobs.length,
    companies: companies.length,
    applications: applications.length,
    profileViews: 184,
  });
}
