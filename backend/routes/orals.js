const express = require('express');
const Oral = require('../models/Oral');

const router = express.Router();

// Define score mapping for options
const scoreMapping = {
    "Never or Almost Never": 1,
    "Generally Not True": 2,
    "Somewhat True": 3,
    "Generally True": 4,
    "Always or almost Always": 5
};

// Define fluency level based on total score
const getFluencyLevel = (score) => {
    if (score >= 128) return "Highly fluent & confident";
    if (score >= 100) return "Good fluency with minor difficulties";
    if (score >= 65) return "Moderate fluency, sometimes struggles";
    return "Low fluency, heavily relies on translation";
};

// Route to submit answers
router.post('/submit-answer', async (req, res) => {
    try {
        const { questionId, selectedOption, userId } = req.body;
        const score = scoreMapping[selectedOption];

        const response = new Oral({ questionId, selectedOption, score, userId });
        await response.save();

        res.status(201).json({ message: 'Answer saved successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Route to calculate total score and fluency level
router.get('/calculate-score/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const responses = await Oral.find({ userId });

        // Ensure scores are valid numbers, replacing null with 0
        const totalScore = responses.reduce((sum, item) => sum + (item.score || 0), 0);
        const fluencyLevel = getFluencyLevel(totalScore);

        res.status(200).json({ totalScore, fluencyLevel });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Route to calculate total oral score
router.get('/total-oral/:userId', async (req, res) => {
    try {
        const { userId } = req.params;

        // Find all responses for the given userId
        const responses = await Oral.find({ userId });

        // Calculate total score, handling null scores
        const totalOralScore = responses.reduce((sum, item) => sum + (item.score || 0), 0);

        res.status(200).send( totalOralScore.toString());
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
