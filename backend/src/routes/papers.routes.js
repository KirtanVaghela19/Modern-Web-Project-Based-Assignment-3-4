import express from "express";
import {
  listPapers,
  findPaperById,
  createPaper
} from "../data/researchhub.store.js";
import { validatePaperSubmission } from "../utils/validate.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(listPapers(req.query.topic));
});

router.get("/:id", (req, res) => {
  const paper = findPaperById(req.params.id);

  if (!paper) {
    return res.status(404).json({ error: "Paper not found" });
  }

  res.json(paper);
});

router.post("/", (req, res) => {
  const result = validatePaperSubmission(req.body);

  if (!result.ok) {
    return res.status(400).json({ error: "Validation failed", details: result.errors });
  }

  const paper = createPaper(result.value);
  res.status(201).json(paper);
});

export default router;
