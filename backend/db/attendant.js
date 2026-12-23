const mongoose = require('mongoose');
const attendantSchema = new mongoose.Schema({
    employeeId: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    position: {
        type: String,
        required: true
    },
    Affiliation: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    phoneNumber: {
        type: String,
        required: true
    },
    isActive: {
        type: Boolean,
        default:true
    },
    workOn: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: false
    }],
    role: {
        type: String,
        required: true
    }
});

const Attendant = mongoose.model("attendants", attendantSchema);
module.exports = Attendant;
