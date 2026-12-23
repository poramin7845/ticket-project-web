const mongoose = require('mongoose');
const prioritySchema = new mongoose.Schema({
    priorityName: {
        type: String,
        required: true
    },
});

const Priority = mongoose.model("priorities", prioritySchema);
module.exports = Priority;