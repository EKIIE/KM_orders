const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// เรียกใช้งาน routes
app.use("/products", require("./routes/products"));
// app.use('/orders', require('./routes/orders'));
// app.use('/customers', require('./routes/customers'));

// เสิร์ฟ frontend
app.use(express.static(path.join(__dirname, "../frontend")));
console.log("Static path:", path.join(__dirname, '../frontend'));


// ทดสอบ API
app.get("/", (req, res) => {
  res.send("Kalamae Order System API running...");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
  console.log('Try open http://localhost:5000/index.html');
});
