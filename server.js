const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const FILE = path.join(__dirname, 'enquiries.json');

app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/enquiry', (req, res) => {
  const { name = '', phone = '', email = '', course = '', message = '' } = req.body;
  if (name.trim().length < 2 || !/^[0-9+ ]{10,14}$/.test(phone.trim()))
    return res.status(400).json({ error: 'Please enter a valid name and mobile number.' });
  const list = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
  list.push({ name, phone, email, course, message, date: new Date().toISOString() });
  fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
  console.log('New enquiry:', name, phone);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));