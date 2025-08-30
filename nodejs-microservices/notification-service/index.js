const amqplib = require("amqplib");

let channel, connection;

async function start() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 30000));
    connection = await amqplib.connect("amqp://rabbitmq");
    channel = await connection.createChannel();
    await channel.assertQueue("task_created");
    console.log("Notification Service is listening to messages");
    channel.consume("task_created", async (message) => {
      if (message) {
        console.log("Receiving message...");
        await new Promise((resolve) => setTimeout(resolve, 30000));
        const taskData = JSON.parse(message.content.toString());
        console.log("Received task title:", taskData.title);
        console.log("Received task data:", taskData);
        channel.ack(message);
      }
    });
  } catch (error) {
    console.error("Error connecting to RabbitMQ:", error);
  }
}

start();