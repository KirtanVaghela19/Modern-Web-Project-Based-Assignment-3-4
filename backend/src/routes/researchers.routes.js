import express from "express";
import { listResearchers } from "../data/researchhub.store.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(listResearchers());
});

export default router;
