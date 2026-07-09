const express = require('express');
const app = express();

// Middleware to parse URL-encoded bodies (form submissions)
app.use(express.urlencoded({ extended: true }));

// Serve the login form at the root URL
app.get('/', (req, res) => {
    res.send(`
        <h2>Login Form</h2>
        <form action="/login" method="POST">
            Email: <input type="email" name="email_id" required><br><br>
            Password: <input type="password" name="password" required><br><br>
            <button type="submit">Login</button>
        </form>
    `);
});

// Handle the login POST request
app.post('/login', (req, res) => {
    const { email_id, password } = req.body;
    console.log(`Login attempt for: ${email_id}`);

    // Simple hardcoded authentication check
    if (email_id === "admin@test.com" && password === "1234") {
        res.send("<h1>Authentication Successful</h1><p>Welcome, Admin!</p>");
    } else {
        res.send("<h1>Invalid Credentials</h1><p>Please try again.</p>");
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Test with Email: admin@test.com and Password: 1234`);
});
