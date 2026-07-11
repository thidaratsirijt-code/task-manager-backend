require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('เชื่อมต่อ MongoDB สำเร็จ!'))
  .catch((err) => console.error('เชื่อมต่อ MongoDB ล้มเหลว:', err));

app.get('/', (req, res) => {
  res.send('Backend server ทำงานแล้ว!');
});

app.listen(PORT, () => {
  console.log(`Server กำลังรันที่ http://localhost:${PORT}`);
});