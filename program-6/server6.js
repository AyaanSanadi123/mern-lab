const express = require('express');
const app = express();
const path = require('path');

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files (like index.html) from the current directory
app.use(express.static(__dirname));

// Route for form submission
app.post('/submit', (req, res) => {
    console.log("Received Data from client:", req.body);
    res.send("Data received successfully via Ajax!");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Open your browser and navigate to http://localhost:${PORT}`);
});
