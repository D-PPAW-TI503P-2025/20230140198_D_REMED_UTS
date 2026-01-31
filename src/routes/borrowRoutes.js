const express = require('express');
const router = express.Router();
const borrowController = require('../controllers/borrowController');
const { requireUser } = require('../middlewares/roleMiddleware');

router.post('/', requireUser, borrowController.borrowBook);

module.exports = router;
