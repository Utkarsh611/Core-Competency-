const express = require('express');
const router = express.Router();
const Reading = require('../models/Reading'); // Import model
const { correctAnswers } = require("../answersR"); // Load correct answers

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

  const reading = new Reading({ userId, questionId, selectedOption, isCorrect, score });
  try {
    await reading.save();
    console.log("Saved in DB:", reading); // 🔥 Debugging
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
    const readings = await Reading.find({ userId });
    res.status(200).json({ success: true, data: readings });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch progress", error: err });
  }
});

// Calculate Total Score
router.get("/total-score/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const userAnswers = await Reading.find({ userId });
    const totalScore = userAnswers.reduce((sum, answer) => sum + (answer.isCorrect ? 1 : 0), 0);

    res.status(200).send( totalScore.toString() );
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to calculate total score", error: err });
  }
});

module.exports = router;
