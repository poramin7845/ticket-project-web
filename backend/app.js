const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;
// test
const attendantRouter = require('./routes/attendant');
app.use(express.json());

app.get('/', (_req, res) => {
    res.send("Server running");
});
app.use("/attendant", attendantRouter);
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