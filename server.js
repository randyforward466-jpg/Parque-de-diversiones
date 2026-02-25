
const express = require("express");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "pages/admin.html"));
});
app.get("/LogIn", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "pages/LogIn.html"));
});
app.get("/Register", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "pages/Register.html"));
});
app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "pages/admin.html"));
});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});