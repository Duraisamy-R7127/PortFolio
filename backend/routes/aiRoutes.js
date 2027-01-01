const express = require('express');
const { handleAsk } = require('../controllers/aiController');

const router = express.Router();

router.post('/ask', handleAsk);

module.exports = router;
