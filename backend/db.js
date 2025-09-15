const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',         // เปลี่ยนตามเครื่องปัง
  database: 'kalamae_db'
});

module.exports = pool;
