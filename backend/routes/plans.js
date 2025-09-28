const express = require("express");
const Plan = require("../models/Plan"); // Import the model
const { correctAnswers } = require("../answers"); // Import correct answers

const router = express.Router();

// Submit answer and calculate score
router.post("/submit-answer", async (req, res) => {
  const { userId, questionId, selectedOption } = req.body;

  // Validate selected option against correct answers
  const correctOption = correctAnswers.find((q) => q.questionId === questionId)?.correctOption;
  const isCorrect = correctOption === selectedOption;
  const score = isCorrect ? 1 : 0;

  // Save the user's answer in the database
  const plan = new Plan({ userId, questionId, selectedOption, isCorrect, score });
  try {
    await plan.save();
    res.status(201).json({ success: true, message: "Answer submitted successfully", isCorrect, score });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to save answer", error: err });
  }
});

// Route to fetch total score
// Route to fetch total score
router.get("/user-total-score/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const answers = await Plan.find({ userId });
    const totalScore = answers.reduce((sum, answer) => sum + (answer.score || 0), 0);
    res.status(200).send(totalScore.toString());
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to calculate total score", error: err });
  }
});

// Route to fetch user progress
router.get("/user-progress/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const answers = await Plan.find({ userId });
    res.status(200).json({ success: true, data: answers });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch progress", error: err });
  }
});

module.exports = router;
