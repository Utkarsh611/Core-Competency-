const express = require('express');
const router = express.Router();
const Answer = require('../models/Answer');
const fetch = require('node-fetch'); // Install with `npm install node-fetch`

// Save an answer and score it
router.post('/', async (req, res) => {
    const { questionId, answer, userId } = req.body;

    try {
        // Call the scoring API
        const response = await fetch('http://127.0.0.1:8000/score_answer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ answer }),
        });

        const { score } = await response.json();

        // Save the answer with the generated score
        const newAnswer = new Answer({ questionId, answer, score, userId });
        await newAnswer.save();

        res.status(201).json({ message: 'Answer saved successfully', score });
    } catch (error) {
        res.status(500).json({ message: 'Error saving answer', error });
    }
});
// API to get the total score from questionId:1 to questionId:11
router.get('/writing-total', async (req, res) => {
    try {
        const { userId } = req.query;
        // Fetch all answers with questionId from 1 to 11
        const answers = await Answer.find({ questionId: { $gte: 1, $lte: 11 }, ...(userId && { userId }) });

        // Calculate total score and round it off
        const totalScore = Math.round(answers.reduce((sum, answer) => sum + (answer.score || 0), 0));

        res.send(totalScore.toString());
    } catch (error) {
        res.status(500).json({ message: 'Error fetching total score', error });
    }
});
router.get('/learning-total', async (req, res) => {
    try {
        const { userId } = req.query;
        // Fetch all answers with questionId from 1 to 11
        const answers = await Answer.find({ questionId: { $gte: 12, $lte: 18 }, ...(userId && { userId }) });

        // Calculate total score and round it off
        const totalScore = Math.round(answers.reduce((sum, answer) => sum + (answer.score || 0), 0));

        res.send(totalScore.toString());
    } catch (error) {
        res.status(500).json({ message: 'Error fetching total score', error });
    }
});
router.get('/digital-total', async (req, res) => {
    try {
        const { userId } = req.query;
        // Fetch all answers with questionId from 1 to 11
        const answers = await Answer.find({ questionId: { $gte: 19, $lte: 28 }, ...(userId && { userId }) });

        // Calculate total score and round it off
        const totalScore = Math.round(answers.reduce((sum, answer) => sum + (answer.score || 0), 0));

        res.send(totalScore.toString());
    } catch (error) {
        res.status(500).json({ message: 'Error fetching total score', error });
    }
});
router.get('/initiative-total', async (req, res) => {
    try {
        const { userId } = req.query;
        // Fetch all answers with questionId from 1 to 11
        const answers = await Answer.find({ questionId: { $gte: 29, $lte: 38 }, ...(userId && { userId }) });

        // Calculate total score and round it off
        const totalScore = Math.round(answers.reduce((sum, answer) => sum + (answer.score || 0), 0));

        res.send(totalScore.toString());
    } catch (error) {
        res.status(500).json({ message: 'Error fetching total score', error });
    }
});

module.exports = router;
