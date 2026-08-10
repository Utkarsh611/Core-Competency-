const express = require('express');
const router = express.Router();
const Basic = require('../models/Basic'); // Import the renamed model
const { correctAnswers } = require("../basicanswers"); // Load correct answers

// Submit Answer
router.post("/submit-answer", async (req, res) => {
  const { userId, questionId, selectedOption } = req.body;
  console.log("Received Data:", req.body); // 🔥 Debugging
  if (!selectedOption) {
    return res.status(400).json({
      success: false,
      message: "No option selected for this question.",
    });
  }

  const correctOption = correctAnswers.find((q) => q.questionId === questionId)?.correctOption;
  const isCorrect = correctOption === selectedOption;
  const score = isCorrect ? 1 : 0;

  const basic = new Basic({ userId, questionId, selectedOption, isCorrect, score }); // Changed to Basic
  try {
    await basic.save();
    console.log("Saved in DB:", basic); // 🔥 Debugging
    res.status(201).json({
      success: true,
      message: "Answer submitted successfully",
      isCorrect,
      score,
    });
  } catch (err) {
    console.error("Error saving answer:", err); // 🔥 Debugging
    res.status(500).json({
      success: false,
      message: "Failed to save answer",
      error: err,
    });
  }
});

// Fetch User Progress
router.get("/user-progress/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const basics = await Basic.find({ userId }); // Changed to Basic
    res.status(200).json({ success: true, data: basics });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch progress", error: err });
  }
});

// Calculate Total Score
router.get("/total-score/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const userAnswers = await Basic.find({ userId }); // Changed to Basic
    const totalScore = userAnswers.reduce((sum, answer) => sum + (answer.isCorrect ? 1 : 0), 0);

    res.status(200).send( totalScore.toString() );
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to calculate total score", error: err });
  }
});

module.exports = router;
