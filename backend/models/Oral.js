const mongoose = require('mongoose');

const oralSchema = new mongoose.Schema({
    questionId: Number,
    selectedOption: String,
    score: Number,  // Store numerical score
    userId: String,
    fluencyLevel: String
});

module.exports = mongoose.model('Oral', oralSchema);
