const db = require('../config/database');

class Balance {
//   static async findAll() {
//     try {
//       const [rows] = await db.query('SELECT * FROM users');
//       return rows;
//     } catch (error) {
//       throw error;
//     }
//   }

  static async getBalance() {
    try {
      const [rows] = await db.query('SELECT * FROM balances ORDER BY id DESC LIMIT 1');
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(data) {
    try {
        console.log("Creating balances with data:", data);
      const [result] = await db.query('INSERT INTO balances SET ?', [data]);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Balance;
