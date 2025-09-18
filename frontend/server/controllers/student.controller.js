import express from "express";

const router = express.Router();

// sample route
router.get("/", (req, res) => {
  res.send("List of students");
});

export default router;
