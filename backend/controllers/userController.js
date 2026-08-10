import { collections, readCollection, writeCollection } from "../config/db.js";
import { normalizeUser, validateUser } from "../models/userModel.js";
export async function listUsers(req, res) {
  res.json(await readCollection(collections.users));
}
export async function getUser(req, res) {
  const x = (await readCollection(collections.users)).find(
    (i) => i.id === req.params.id
  );
  if (!x) return res.status(404).json({ message: "User not found." });
  res.json(x);
}
export async function createUser(req, res) {
  const e = validateUser(req.body);
  if (e) return res.status(400).json({ message: e });
  const a = await readCollection(collections.users);
  const x = normalizeUser(req.body, `user-${Date.now()}`);
  a.push(x);
  await writeCollection(collections.users, a);
  res.status(201).json(x);
}
export async function updateUser(req, res) {
  const e = validateUser(req.body);
  if (e) return res.status(400).json({ message: e });
  const a = await readCollection(collections.users),
    i = a.findIndex((x) => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ message: "User not found." });
  a[i] = normalizeUser(req.body, req.params.id, a[i]);
  await writeCollection(collections.users, a);
  res.json(a[i]);
}
export async function deleteUser(req, res) {
  const a = await readCollection(collections.users),
    n = a.filter((x) => x.id !== req.params.id);
  if (n.length === a.length)
    return res.status(404).json({ message: "User not found." });
  await writeCollection(collections.users, n);
  res.json({ message: "Deleted successfully." });
}
