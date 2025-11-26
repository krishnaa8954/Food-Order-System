const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const users = [
  { name: "Krishna", email: "krishna@example.com", password: "123456" },
];

app.post("/api/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.json({ success: false, message: "All fields required" });

  const existing = users.find((u) => u.email === email);
  if (existing)
    return res.json({ success: false, message: "User already exists" });

  users.push({ name, email, password });

  res.json({ success: true, message: "Signup successful" });
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user)
    return res.json({
      success: false,
      message: "User not found. Please sign up.",
    });

  res.json({
    success: true,
    message: "Login successful",
    user: {
      name: user.name,
      email: user.email,
    },
  });
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
