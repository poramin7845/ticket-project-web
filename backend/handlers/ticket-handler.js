const Ticket = require("../db/ticket");

async function addTicket(model) {
    let ticket = new Ticket({ ...model });
    await ticket.save();
    return ticket.toObject();
}

async function getAllTicket() {
    let tickets = (await Ticket.find()
    .populate({ path: 'assignedTo', select: 'name position' })
    .populate({ path: 'status', select: 'statusName' })
    .populate({ path: 'priority', select: 'priorityName' })
    .populate({ path: 'customerId', select: 'name' })
);
    return tickets.map((x) => x.toObject());
}

async function getTicket(id) {
    let ticket = await Ticket.findById(id);
    return ticket.map((x) => x.toObject());
}

async function updateTicket(id, model) {
    await Ticket.findByIdAndUpdate(id, model);
    return;
}

async function deleteTicket(id) {
    await Ticket.findByIdAndDelete(id);
    return;
}

module.exports = {
    addTicket,
    getAllTicket,
    updateTicket,
    deleteTicket,
    getTicket
}