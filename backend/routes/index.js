import { Router } from "express";
import * as jobs from "../controllers/jobController.js";
import * as companies from "../controllers/companyController.js";
import * as applications from "../controllers/applicationController.js";
import * as users from "../controllers/userController.js";
import { stats } from "../controllers/dashboardController.js";

const router = Router();

router.get("/health", (req, res) =>
  res.json({
    ok: true,
    service: "VeriCareer API",
    timestamp: new Date().toISOString(),
  })
);

router.get("/jobs", jobs.listJobs);
router.get("/jobs/:id", jobs.getJob);
router.post("/jobs", jobs.createJob);
router.put("/jobs/:id", jobs.updateJob);
router.delete("/jobs/:id", jobs.deleteJob);
router.get("/companies", companies.listCompanies);
router.get("/companies/:id", companies.getCompany);
router.post("/companies", companies.createCompany);
router.put("/companies/:id", companies.updateCompany);
router.delete("/companies/:id", companies.deleteCompany);
router.get("/applications", applications.listApplications);
router.get("/applications/:id", applications.getApplication);
router.post("/applications", applications.createApplication);
router.put("/applications/:id", applications.updateApplication);
router.delete("/applications/:id", applications.deleteApplication);
router.get("/users", users.listUsers);
router.get("/users/:id", users.getUser);
router.post("/users", users.createUser);
router.put("/users/:id", users.updateUser);
router.delete("/users/:id", users.deleteUser);
router.get("/dashboard/stats", stats);

export default router;
