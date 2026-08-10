import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.join(__dirname, "../data");

export const collections = {
  jobs: path.join(DATA_DIR, "jobs.json"),
  companies: path.join(DATA_DIR, "companies.json"),
  applications: path.join(DATA_DIR, "applications.json"),
  users: path.join(DATA_DIR, "users.json"),
};

export async function connectDB() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  for (const file of Object.values(collections)) {
    try {
      await fs.access(file);
    } catch {
      await fs.writeFile(file, "[]");
    }
  }
  console.log("✓ VeriCareer DB connected (JSON data store)");
}

export async function readCollection(file) {
  return JSON.parse(await fs.readFile(file, "utf8"));
}

export async function writeCollection(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2));
  return data;
}
