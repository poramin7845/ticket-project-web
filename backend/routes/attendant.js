const express = require("express");
const router = express.Router();
const { getAllAttendant, addAttendant, updateAttendant,
    deleteAttendant,getAttendant } = require('../handlers/attendant-handler');

router.post("", async (req, res) => {
    // console.log("here");
    let model = req.body;
    let result = await addAttendant(model);
    res.send(result);
});

router.get("", async (req, res) => {
    let result = await getAllAttendant();
    res.send(result);
});

router.get("/:id", async (req, res) => {
    let result = await getAttendant(req.params["id"]);
    res.send(result);
});

router.put("/:id", async (req, res) => {
    await updateAttendant(req.params["id"], req.body);
    res.send({ message: "Attendant updated successfully" });
})

router.delete("/:id", async (req, res) => {
    await deleteAttendant(req.params["id"]);
    res.send({ message: "Attendant deleted successfully" });
})

module.exports = router;

