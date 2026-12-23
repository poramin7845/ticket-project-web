const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;
const cors = require("cors");
const attendantRouter = require('./routes/attendant');
const ticketRouter = require('./routes/ticket');
const statusRouter = require('./routes/status');
const priorityRouter = require('./routes/priority');
const customerRouter = require('./routes/customer');
const projectRouter = require('./routes/project');

app.use(express.json());
app.use(cors());
app.get('/', (_req, res) => {
    res.send("Server running");
});
app.use("/attendant", attendantRouter);
app.use("/ticket",ticketRouter);
app.use("/status",statusRouter);
app.use("/priority",priorityRouter);
app.use("/customer",customerRouter);
app.use("/project",projectRouter);

async function connectDb() {
    await mongoose.connect("mongodb://localhost:27017/", {
        dbName: "project-ticket-db",
    });
    console.log("Connected to MongoDB");
}
connectDb().catch((err) => {
  console.error("Failed to connect to MongoDB", err);
})
app.listen(port, () => {
    console.log("Server is running on port ", port);
});