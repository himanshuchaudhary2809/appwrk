const db = require('../config/database');

class Transaction {
  static async findAll() {
    try {
      const [rows] = await db.query(`
        SELECT t.*, b.balance
        FROM transactions t
        LEFT JOIN balances b ON t.id = b.transactions_id
        ORDER BY t.created_at DESC
      `);
      return rows;
    } catch (error) {
      throw error;
    }
  }

//   static async findById(id) {
//     try {
//       const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
//       return rows[0];
//     } catch (error) {
//       throw error;
//     }
//   }

  static async create(data) {
    try {
      const [result] = await db.query('INSERT INTO transactions SET ?', [data]);
      return {
        id: result.insertId,
        ...data
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Transaction;
