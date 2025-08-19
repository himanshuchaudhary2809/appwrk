const Balance = require("../models/balance.model");

class BalanceController {
  static async createBalance(id,balance=0) {
    try {
      if (!id) {
        return res.status(400).json({ message: "transaction ID is required." });
      }
      await Balance.create({balance, transaction_id: id});
      return true
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = BalanceController;
