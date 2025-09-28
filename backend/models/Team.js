const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
    questionId: Number,
    selectedOption: String,
    score: Number,
    userId: String,
    category: String
});

module.exports = mongoose.model('Team', teamSchema);
