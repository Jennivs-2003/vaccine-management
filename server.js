const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory "database"
let appointments = [];

app.use(cors());
app.use(express.json());

// Serve static frontend files (HTML, CSS, JS) from current folder
app.use(express.static(__dirname));

// Root route -> serve main login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

// Get all appointments
app.get('/api/appointments', (req, res) => {
  res.json(appointments);
});

// Create appointment
app.post('/api/appointments', (req, res) => {
  const { center, vaccine, date, status } = req.body;
  const appt = { id: Date.now(), center, vaccine, date, status: status || 'Confirmed' };
  appointments.push(appt);
  res.status(201).json(appt);
});

// Delete appointment
app.delete('/api/appointments/:id', (req, res) => {
  const id = Number(req.params.id);
  appointments = appointments.filter(a => a.id !== id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});