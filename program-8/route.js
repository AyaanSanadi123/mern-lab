const express = require('express');
const app = express();

// User Route
app.get('/user', (req, res) => {
  res.json({ role: "User", name: "John Doe", status: "Active" });
});

// Admin Route
app.get('/admin', (req, res) => {
  res.json({ role: "Admin", name: "Super User", privileges: ["read", "write", "delete"] });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Routing server listening on http://localhost:${PORT}`);
  console.log(`Test User route: http://localhost:${PORT}/user`);
  console.log(`Test Admin route: http://localhost:${PORT}/admin`);
});
