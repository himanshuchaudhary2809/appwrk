const express = require('express');
const TransactionController = require('../controllers/transaction.controller');

const router = express.Router();

router.post('/', TransactionController.createTransactions);
router.get('/', TransactionController.getAllTransactions);

module.exports = router;
