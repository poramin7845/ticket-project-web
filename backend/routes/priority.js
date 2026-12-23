const express = require("express");
const router = express.Router();
const { addPriority, getAllPriority, getPriority,
    updatePriority,deletePriority } = require('../handlers/priority-handler');

router.post("", async (req, res) => {
    let model = req.body;
    let result = await addPriority(model);
    res.send(result);
});

router.get("", async (req, res) => {
    let result = await getAllPriority();
    res.send(result);
});

router.get("/:id", async (req, res) => {
    let result = await getPriority(req.params["id"]);
    res.send(result);
})

router.put("/:id", async (req, res) => {
    await updatePriority(req.params["id"], req.body);
    res.send({ message: "Status updated successfully" });
})

router.delete("/:id", async (req, res) => {
    await deletePriority(req.params["id"]);
    res.send({ message: "Status deleted successfully" });
})

module.exports = router;