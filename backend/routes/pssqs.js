const express = require('express');
const router = express.Router();
const Response = require('../models/Pssq');

const scoreMapping = {
    'Strongly Agree': 5,
    'Slightly Agree': 4,
    'Not Sure': 3,
    'Slightly Disagree': 2,
    'Strongly Disagree': 1
};

const categoryMapping = {
    Sensing: [4, 5, 10, 16, 19],
    Intuitive: [3, 8, 11, 13, 18],
    Feeling: [2, 6, 9, 14, 17],
    Thinking: [1, 7, 12, 15, 20]
};

// Submit an answer
router.post('/submit-answer', async (req, res) => {
    const { questionId, selectedOption, userId } = req.body;

    if (!questionId || !selectedOption || !userId) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const score = scoreMapping[selectedOption];
    let category = null;

    for (let [key, questions] of Object.entries(categoryMapping)) {
        if (questions.includes(questionId)) {
            category = key;
            break;
        }
    }

    try {
        const response = new Response({
            questionId,
            selectedOption,
            score,
            userId,
            category
        });

        await response.save();
        res.status(201).json({ message: 'Answer submitted successfully!', response });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// Get final scores
router.get('/final-score/:userId', async (req, res) => {
    const { userId } = req.params;

    try {
        const responses = await Response.find({ userId });
        const categoryScores = {
            Sensing:0,
            Intuitive: 0,
            Feeling:0,
            Thinking: 0
        };

        responses.forEach(response => {
            categoryScores[response.category] += response.score;
        });

        res.json({ categoryScores });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error.' });
    }
});


// Get highest category score
router.get('/total-score/:userId', async (req, res) => {
    const { userId } = req.params;

    try {
        const responses = await Response.find({ userId });
        const categoryScores = {
            Sensing: 0,
            Intuitive: 0,
            Feeling: 0,
            Thinking: 0
        };

        // Calculate total scores for each category
        responses.forEach(response => {
            categoryScores[response.category] += response.score;
        });

        // Find the highest category score
        const highestScore = Math.max(...Object.values(categoryScores));
        
        res.status(200).send(highestScore.toString()); // Send only the highest score as plain text
    } catch (err) {
        res.status(500).json({ error: 'Internal server error.' });
    }
});





module.exports = router;
