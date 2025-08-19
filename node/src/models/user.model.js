const db = require('../config/database');

class User {
  static async findAll() {
    try {
      const [rows] = await db.query('SELECT * FROM users');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(userData) {
    try {
      const [result] = await db.query('INSERT INTO users SET ?', [userData]);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;
