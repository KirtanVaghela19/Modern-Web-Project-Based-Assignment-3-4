import express from "express";
import { listProjects } from "../data/researchhub.store.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(listProjects());
});

export default router;
