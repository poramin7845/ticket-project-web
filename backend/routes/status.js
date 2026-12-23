const express = require("express");
const router = express.Router();
const { addStatus, getAllStatus, getStatus,
    updateStatus,deleteStatus } = require('../handlers/status-handler');

router.post("", async (req, res) => {
    let model = req.body;
    let result = await addStatus(model);
    res.send(result);
});

router.get("", async (req, res) => {
    let result = await getAllStatus();
    res.send(result);
});

router.get("/:id", async (req, res) => {
    let result = await getStatus(req.params["id"]);
    res.send(result);
})

router.put("/:id", async (req, res) => {
    await updateStatus(req.params["id"], req.body);
    res.send({ message: "Status updated successfully" });
})

router.delete("/:id", async (req, res) => {
    await deleteStatus(req.params["id"]);
    res.send({ message: "Status deleted successfully" });
})

module.exports = router;