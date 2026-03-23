const express = require("express");
const router = express.Router();
const {
  getQuestions,
  evaluateAnswer,
  saveResult,
  getResults
} = require("../controllers/interviewController");

router.get("/questions/:role", getQuestions);
router.post("/evaluate", evaluateAnswer);
router.post("/save", saveResult);
router.get("/results/:userId", getResults);

module.exports = router;