const { askPortfolioAI } = require('../services/geminiService');

async function handleAsk(req, res) {
  try {
    const rawQuestion = req.body?.question;
    const history = req.body?.history;

    if (typeof rawQuestion !== 'string' || !rawQuestion.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid question.'
      });
    }

    const question = rawQuestion.trim();
    if (question.length > 600) {
      return res.status(400).json({
        success: false,
        error: 'Question is too long. Please keep it under 600 characters.'
      });
    }

    const result = await askPortfolioAI(question, history);
    return res.status(200).json({
      success: true,
      answer: result.answer,
      provider: result.provider
    });
  } catch (err) {
    const status = err.status === 429 ? 429 : 500;
    const message =
      status === 429
        ? 'AI rate limit reached. Please wait a few seconds and try again.'
        : 'Unable to reach the AI service right now. Please try again or email duraisamy.r2025aids@sece.ac.in.';

    console.error('[AI Controller Error]', err.message);
    return res.status(status).json({
      success: false,
      error: message
    });
  }
}

module.exports = { handleAsk };
