const express = require("express");
const router = express.Router();
const { addTicket, getAllTicket, updateTicket, deleteTicket, getTicket } = require("../handlers/ticket-handler");


router.post("", async (req, res) => {
    let model = req.body;
    let result = await addTicket(model);
    res.send(result);
});

router.get("", async (req, res) => {
    let result = await getAllTicket();
    res.send(result);
});

router.get("/:id", async (req, res) => {
    let result = await getTicket(req.params["id"]);
    res.send(result);
})

router.put("/:id", async (req, res) => {
    await updateTicket(req.params["id"], req.body);
    res.send({ message: "Ticket updated successfully" });
})

router.delete("/:id", async (req, res) => {
    await deleteTicket(req.params["id"]);
    res.send({ message: "Ticket deleted successfully" });
})

module.exports = router;