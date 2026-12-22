const express = require("express");
const router = express.Router();
const { getAllAttendant,addAttendant } = require('../handlers/attendant-handler');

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

module.exports = router;

