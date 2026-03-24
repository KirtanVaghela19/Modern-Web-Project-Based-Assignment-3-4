import express from "express";
import cors from "cors";

import papersRouter from "./routes/papers.routes.js";
import overviewRouter from "./routes/overview.routes.js";
import projectsRouter from "./routes/projects.routes.js";
import researchersRouter from "./routes/researchers.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "researchhub-api" });
});

app.use("/api/overview", overviewRouter);
app.use("/api/papers", papersRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/researchers", researchersRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
