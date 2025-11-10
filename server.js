const express = require('express');
const path = require('path');
const Database = require('better-sqlite3');

const app = express();

// Koble til databasen (ligger én mappe opp)
const dbPath = path.join(__dirname, '..', 'app.db');
const db = new Database(dbPath);

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // gjør public/ tilgjengelig

// API – hent oppgaver
app.get('/api/oppgaver', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM oppgaver LIMIT 50').all();
    res.json(rows);
  } catch (error) {
    console.error('Feil ved henting av oppgaver:', error.message);
    res.status(500).json({ error: 'Kunne ikke hente oppgaver' });
  }
});

// Frontend – vis forsiden
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Clean Hero kjører på http://localhost:${PORT}`));