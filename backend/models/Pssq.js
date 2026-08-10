const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
    questionId: Number,
    selectedOption: String,
    score: Number,
    userId: String,
    category: String
});

module.exports = mongoose.model('Response', responseSchema);
