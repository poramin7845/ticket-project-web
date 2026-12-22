const mongoose = require('mongoose');
const projectSchema = new mongoose.Schema({

});

const Project = mongoose.model("projects", projectSchema);
module.exports = Project;
