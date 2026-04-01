import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

app.post("/api/user/register", (req, res) => {
     console.log(req.body);
    res.send("Post API is running...")
})

app.get("/api/users", (req, res) => {
    res.send("API Running...");
});

app.delete("/api/users/:id", () => {
})

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});