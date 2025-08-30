const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3001;

app.use(express.json());

mongoose
  .connect("mongodb://mongo:27017/users")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("Error connecting to mongodb: ", err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User = mongoose.model("User", userSchema);

app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Error fetching users" });
  }
});

app.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    console.error("Error saving user:", error);
    res.status(500).json({ error: "Error saving user" });
  }
});

app.get("/", (req, res) => {
  try {
    res.send("User Service");
  } catch (error) {
    console.error("Error sending response:", error);
    res.status(500).json({ error: "Error sending response" });
  }
});

app.listen(port, async () => {
  console.log(`User Service started on port ${port}`);
});
