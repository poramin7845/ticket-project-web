const Status = require("../db/status");

async function addStatus(model) {
    let status = new Status({ ...model });
    await status.save();
    return status.toObject();
}

async function getAllStatus() {
    let statuses = await Status.find();
    return statuses.map((x) => x.toObject());
}

async function getStatus(id) {
    let status = await Status.findById(id);
    return status.map((x) => x.toObject());
}

async function updateStatus(id,model) {
    await Status.findByIdAndUpdate(id,model);
    return;
}

async function deleteStatus(id) {
    await Status.findByIdAndDelete(id);
    return;
}

module.exports = {
     addStatus,
    getAllStatus,
    updateStatus,
    deleteStatus,
    getStatus
}