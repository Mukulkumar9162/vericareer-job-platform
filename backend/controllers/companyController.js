import { collections, readCollection, writeCollection } from "../config/db.js";
import { normalizeCompany, validateCompany } from "../models/companyModel.js";
export async function listCompanies(req, res) {
  res.json(await readCollection(collections.companies));
}
export async function getCompany(req, res) {
  const x = (await readCollection(collections.companies)).find(
    (i) => i.id === req.params.id
  );
  if (!x) return res.status(404).json({ message: "Company not found." });
  res.json(x);
}
export async function createCompany(req, res) {
  const e = validateCompany(req.body);
  if (e) return res.status(400).json({ message: e });
  const a = await readCollection(collections.companies);
  const x = normalizeCompany(req.body, `company-${Date.now()}`);
  a.push(x);
  await writeCollection(collections.companies, a);
  res.status(201).json(x);
}
export async function updateCompany(req, res) {
  const e = validateCompany(req.body);
  if (e) return res.status(400).json({ message: e });
  const a = await readCollection(collections.companies),
    i = a.findIndex((x) => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ message: "Company not found." });
  a[i] = normalizeCompany(req.body, req.params.id, a[i]);
  await writeCollection(collections.companies, a);
  res.json(a[i]);
}
export async function deleteCompany(req, res) {
  const a = await readCollection(collections.companies),
    n = a.filter((x) => x.id !== req.params.id);
  if (n.length === a.length)
    return res.status(404).json({ message: "Company not found." });
  await writeCollection(collections.companies, n);
  res.json({ message: "Deleted successfully." });
}
