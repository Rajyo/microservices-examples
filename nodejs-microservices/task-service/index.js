const express = require("express");
const mongoose = require("mongoose");
const amqplib = require("amqplib");

const app = express();
const port = 3002;

app.use(express.json());

mongoose
  .connect("mongodb://mongo:27017/tasks")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("Error connecting to mongodb: ", err));

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  userId: String,
});

const Task = mongoose.model("User", taskSchema);

let channel, connection;

async function connectRabbitMQWithRetry(retryCount = 5, delay = 10000) {
  while (retryCount) {
    try {
      connection = await amqplib.connect("amqp://rabbitmq");
      channel = await connection.createChannel();
      await channel.assertQueue("task_created");
      console.log("Connected to RabbitMQ");
      break;
    } catch (error) {
      console.error("Error connecting to RabbitMQ:", error);
      retryCount--;
      console.log(`Retrying in ${delay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Error fetching tasks" });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();

    const message = {
      taskId: task._id,
      title: task.title,
      description: task.description,
    };
    if (!channel) {
      res.status(503).json({ error: "RabbitMQ not connected" });
    }
    channel.sendToQueue("task_created", Buffer.from(JSON.stringify(message)));

    res.status(201).json(task);
  } catch (error) {
    console.error("Error saving task:", error);
    res.status(500).json({ error: "Error saving task" });
  }
});

app.get("/", (req, res) => {
  try {
    res.send("Task Service");
  } catch (error) {
    console.error("Error sending response:", error);
    res.status(500).json({ error: "Error sending response" });
  }
});

app.listen(port, async () => {
  console.log(`Task Service started on port ${port}`);

  await connectRabbitMQWithRetry();
});
