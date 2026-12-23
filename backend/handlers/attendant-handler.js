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

async function getAttendant(id) {
   let attendant = await Attendant.findById(id);
    return attendant.toObject();
}

async function updateAttendant(id,model) {
    await Attendant.findByIdAndUpdate(id,model);
    return;
}

async function deleteAttendant(id) {
    await Attendant.findByIdAndDelete(id);
    return;
}

module.exports = {
    addAttendant,
    getAllAttendant,
    updateAttendant,
    deleteAttendant,
    getAttendant
}