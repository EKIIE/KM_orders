const express = require('express');
const router = express.Router();
const db = require('../db');

// ดึงออเดอร์ทั้งหมด
router.get('/', async (req, res) => {
  const [rows] = await db.query("SELECT * FROM orders");
  res.json(rows);
});

// เพิ่มออเดอร์ใหม่
router.post('/', async (req, res) => {
  const { receipt_no, customer_id, order_date, total_amount } = req.body;
  try {
    await db.query(
      "INSERT INTO orders (receipt_no, customer_id, order_date, order_status, total_amount) VALUES (?,?,?,?,?)",
      [receipt_no, customer_id, order_date, 'pending', total_amount]
    );
    res.json({ message: "Order created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
