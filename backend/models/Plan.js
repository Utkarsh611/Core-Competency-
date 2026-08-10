const mongoose = require("mongoose");

const planSchema = new mongoose.Schema({
  userId: String,
  questionId: Number,
  selectedOption: String,
  isCorrect: Boolean,
  score: Number, // Added score field
});

const Plan = mongoose.model("Plan", planSchema);

module.exports = Plan;
