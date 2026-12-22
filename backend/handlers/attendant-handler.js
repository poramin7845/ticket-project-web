const Attendant = require("../db/attendant");

async function addAttendant(model) {
    let attendant = new Attendant({ ...model });
    await attendant.save();
    return attendant.toObject();
}

async function getAllAttendant() {
    let attendants = await Attendant.find();
    return attendants.map((x) => x.toObject());
}

module.exports = {
    addAttendant,
    getAllAttendant
}