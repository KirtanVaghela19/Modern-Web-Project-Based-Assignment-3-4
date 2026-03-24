import express from "express";
import { getOverview } from "../data/researchhub.store.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(getOverview());
});

export default router;
