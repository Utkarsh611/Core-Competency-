const mongoose = require('mongoose');

const readingSchema = new mongoose.Schema({
  userId: String,
  questionId: Number,
  selectedOption: String,
  isCorrect: Boolean,
  score: Number, // New field
});

const Reading = mongoose.model("Reading", readingSchema);

module.exports = Reading;
