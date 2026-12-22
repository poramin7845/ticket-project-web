const mongoose = require('mongoose');
const attendantSchema = new mongoose.Schema({
    employeeId: String,
    name: String,
    position: String,
    Affiliation: String,
    email: String,
    createdAt: {
        type: Date,
        default: Date.now
    },
    phoneNumber: String,
    isActive: Boolean,
    workOn: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project'
    }],
    role: String
});

const Attendant = mongoose.model("attendants", attendantSchema);
module.exports = Attendant;
