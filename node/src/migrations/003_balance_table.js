const mysql = require('mysql2/promise');
require('dotenv').config();

async function up() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  try {
    await connection.query(`
      CREATE TABLE balances (
        id INT AUTO_INCREMENT PRIMARY KEY,
        balance INT DEFAULT 0,
        transactions_id INT NOT NULL
      );
    `);
    console.log('Balances table created successfully');
  } catch (error) {
    console.error('Error creating balances table:', error);
    throw error;
  } finally {
    await connection.end();
  }
}

async function down() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  try {
    await connection.query('DROP TABLE IF EXISTS balances;');
    console.log('balances table dropped successfully');
  } catch (error) {
    console.error('Error dropping users table:', error);
    throw error;
  } finally {
    await connection.end();
  }
}

module.exports = {
  up,
  down
};
