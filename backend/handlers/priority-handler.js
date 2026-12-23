const Priority = require("../db/priority");

async function addPriority(model) {
    let priority = new Priority({ ...model });
    await priority.save();
    return priority.toObject();
}

async function getAllPriority() {
    let priorities = await Priority.find();
    return priorities.map((x) => x.toObject());
}

async function getPriority(id) {
    let priority = await Priority.findById(id);
    return priority.map((x) => x.toObject());
}

async function updatePriority(id,model) {
    await Priority.findByIdAndUpdate(id,model);
    return;
}

async function deletePriority(id) {
    await Priority.findByIdAndDelete(id);
    return;
}

module.exports = {
    addPriority,
    getAllPriority,
    updatePriority,
    deletePriority,
    getPriority
}