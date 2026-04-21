const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// LOGIN TEST API
app.post("/login-test", (req, res) => {

    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        res.json({
            status: "Pass",
            message: "Login successful"
        });
    } else {
        res.json({
            status: "Fail",
            message: "Invalid credentials"
        });
    }
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});