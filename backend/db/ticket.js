const mongoose = require('mongoose');
const ticketSchema = new mongoose.Schema({
    problemName: String,
    detail: String,
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    dueDate: Date,
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'attendants'
    },
    status: String,
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'customers'
    },
    priority: String,
    solution: String,
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'attendants'
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'attendants'
    },
    log: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'logs'
    }]

});

const Ticket = mongoose.model("tickets", ticketSchema);
module.exports = Ticket;
