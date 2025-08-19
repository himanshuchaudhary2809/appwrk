const mysql = require('mysql2/promise');
require('dotenv').config();

async function runMigrations() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true // Enable running multiple SQL statements at once
  });

  try {
    // Create migrations table if it doesn't exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Get list of executed migrations
    const [executed] = await connection.query('SELECT name FROM migrations');
    const executedMigrations = executed.map(row => row.name);

    // Run migrations
    console.log('Running migrations...');

    // 001_create_users_table
    if (!executedMigrations.includes('001_create_users_table')) {
      console.log('Running: 001_create_users_table');
      await connection.query(`
        CREATE TABLE users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );
      `);
      await connection.query('INSERT INTO migrations (name) VALUES (?)', ['001_create_users_table']);
      console.log('Completed: 001_create_users_table');
    }

    if (!executedMigrations.includes('002_create_transaction_table')) {
      console.log('Running: 002_create_transaction_table');
      await connection.query(`
        CREATE TABLE transactions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        description VARCHAR(255) NOT NULL,
        credit INT,
        debit INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
      `);
      await connection.query('INSERT INTO migrations (name) VALUES (?)', ['002_create_transaction_table']);
      console.log('Completed: 002_create_transaction_table');
    }

    if (!executedMigrations.includes('003_balance_table')) {
      console.log('Running: 003_balance_table');
      await connection.query(`
        CREATE TABLE balances (
        id INT AUTO_INCREMENT PRIMARY KEY,
        balance INT DEFAULT 0,
        transactions_id INT NOT NULL
      );
      `);
      await connection.query('INSERT INTO migrations (name) VALUES (?)', ['003_balance_table']);
      console.log('Completed: 003_balance_table');
    }

    // Add more migrations here...

    console.log('All migrations completed successfully!');
  } catch (error) {
    console.error('Error running migrations:', error);
    throw error;
  } finally {
    await connection.end();
  }
}

// Run migrations
runMigrations().catch(console.error);
