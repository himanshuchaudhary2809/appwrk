const Balance = require("../models/balance.model");
const Transaction = require("../models/transaction.model");
const User = require("../models/user.model");

class TransactionController {
  static async getAllTransactions(req, res) {
    try {
      const users = await Transaction.findAll();
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
  static async createTransactions(req, res) {
    try {
      const { description, credit, debit } = req.body;
      if (!description) {
        return res.status(400).json({ message: "Description is required." });
      }
      if (!credit && !debit) {
        return res
          .status(400)
          .json({ message: "Either credit or debit amount are required." });
      }
      const transaction = await Transaction.create(req.body);
      const result = await Balance.getBalance();
      let balance = result ? result.balance : 0;
      if (credit) {
        balance += credit;
      } else {
        balance -= debit;
      }
      await Balance.create({balance, transactions_id: transaction.id});
      res.status(201).json({
        message: "Transaction created successfully",
        id: transaction.id,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = TransactionController;
