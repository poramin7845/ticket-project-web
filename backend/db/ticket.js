const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    problemName: {
        type: String,
        required: true
    },

    detail: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now,
        required: true
    },

    updatedAt: {
        type: Date,
        default: Date.now,
        required: true
    },

    dueDate: {
        type: Date,
        required: false
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'attendants',
        required: true
    },

    status: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'statuses',
        required: true
    },

    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'customers',
    },

    priority: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'priorities',
        required: true
    },

    solution: {
        type: String,
        required: false
    },

    conversations: [{
        attendantId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'attendants',
            required: true
        },
        text: {
            type: String,
        },
        image: {
            type: String,
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }
    ],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'attendants',
        required: true
    },

    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'attendants',
        required: true
    }

    // log: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'logs',
    //     default: []
    // }]
});

const Ticket = mongoose.model('tickets', ticketSchema);

module.exports = Ticket;