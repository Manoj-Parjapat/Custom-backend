const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let users = []; // Simple in-memory user storage

// Register API
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    const exists = users.find(u => u.username === username);
    if (exists) return res.status(400).send({ status: 'failed', message: 'User already exists' });

    users.push({ username, password });
    res.send({ status: 'ok', message: 'User registered successfully' });
});

// Login API
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if(user) res.send({ status: 'ok', message: 'Login successful' });
    else res.status(401).send({ status: 'failed', message: 'Invalid credentials' });
});

// Forget Password API
app.post('/forgot', (req, res) => {
    const { username } = req.body;
    const user = users.find(u => u.username === username);
    if(user) res.send({ status: 'ok', message: `Password: ${user.password}` });
    else res.status(404).send({ status: 'failed', message: 'User not found' });
});

app.listen(3000, () => console.log('Server running on port 3000'));

