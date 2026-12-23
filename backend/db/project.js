const mongoose = require('mongoose');
const projectSchema = new mongoose.Schema({
    projectName: {
        type: String,
        required: true
    },
    employee: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'attendants',
        default:[]
    }]
});

const Project = mongoose.model("projects", projectSchema);
module.exports = Project;
