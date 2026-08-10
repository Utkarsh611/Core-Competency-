const mongoose = require('mongoose');

const basicSchema = new mongoose.Schema({
  userId: String,
  questionId: Number,
  selectedOption: String,
  isCorrect: Boolean,
  score: Number, // New field
});

const Basic = mongoose.model("Basic", basicSchema);

module.exports = Basic;
