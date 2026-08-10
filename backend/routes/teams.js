const express = require('express');
const router = express.Router();
const Team = require('../models/team');

const scoreMapping = {
    'Almost always': 5,
    'Frequently': 4,
    'Occasionally': 3,
    'Seldom': 2,
    'Almost never': 1
};

const categoryMapping = {
    Forming: [1, 5, 10, 15, 18, 21, 27, 29],
    Storming: [2, 7, 9, 16, 20, 23, 28, 31],
    Norming: [4, 6, 11, 13, 19, 24, 25, 30],
    Performing: [3, 8, 12, 14, 17, 22, 26, 32]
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
        const team = new Team({
            questionId,
            selectedOption,
            score,
            userId,
            category
        });

        await team.save();
        res.status(201).json({ message: 'Answer submitted successfully!', response: team });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// Get final scores
router.get('/final-score/:userId', async (req, res) => {
    const { userId } = req.params;

    try {
        const teams = await Team.find({ userId });
        const categoryScores = {
            Forming: 0,
            Storming: 0,
            Norming: 0,
            Performing: 0
        };

        teams.forEach(team => {
            categoryScores[team.category] += team.score;
        });

        res.json({ categoryScores });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// Get dominant score
// Get dominant score
router.get('/total-score/:userId', async (req, res) => {
    const { userId } = req.params;

    try {
        const teams = await Team.find({ userId });
        const categoryScores = {
            Forming: 0,
            Storming: 0,
            Norming: 0,
            Performing: 0
        };

        teams.forEach(team => {
            categoryScores[team.category] += team.score;
        });

        const sortedScores = Object.entries(categoryScores).sort((a, b) => b[1] - a[1]);
        const highestScore = sortedScores[0][1];

        // Return the highest score directly (without the object wrapper)
        res.send(highestScore.toString());  // Send the score as a plain value
    } catch (err) {
        res.status(500).json({ error: 'Internal server error.' });
    }
});


module.exports = router;
