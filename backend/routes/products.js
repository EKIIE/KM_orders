// backend/routes/products.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// ดึงสินค้าทั้งหมด
router.get('/', async (req, res) => {
    console.log("Get /products called");
  try {
    const [rows] = await db.query("SELECT * FROM products ORDER BY product_id DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// เพิ่มสินค้าใหม่
router.post('/', async (req, res) => {
  const { km_name, km_price } = req.body;
  if (!km_name || !km_price) {
    return res.status(400).json({ error: "กรุณากรอกชื่อและราคา" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO products (km_name, km_price) VALUES (?, ?)",
      [km_name, km_price]
    );
    res.json({ message: "เพิ่มสินค้าสำเร็จ", product_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
