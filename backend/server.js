import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { config } from "./config/index.js";
import routes from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: config.frontendOrigin }));
app.use(express.json({ limit: "2mb" }));
app.get("/", (req, res) =>
  res.json({ service: "VeriCareer API", status: "running" })
);
app.use("/api", routes);
app.use((_req, res) =>
  res.status(404).json({ message: "API route not found." })
);
app.use(errorHandler);

await connectDB();
app.listen(config.port, () =>
  console.log(`✓ VeriCareer API running on http://localhost:${config.port}`)
);
