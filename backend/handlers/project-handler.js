const Project = require("../db/project");

async function addProject(model) {
    let project = new Project({ ...model });
    await project.save();
    return project.toObject();
}

async function getAllProject() {
    let projects = await Project.find();
    return projects.map((x) => x.toObject());
}

async function getProject(id) {
    let project = await Project.findById(id);
    return project.map((x) => x.toObject());
}

async function updateProject(id,model) {
    await Project.findByIdAndUpdate(id,model);
    return;
}

async function deleteProject(id) {
    await Project.findByIdAndDelete(id);
    return;
}

module.exports = {
    addProject,
    getAllProject,
    updateProject,
    deleteProject,
    getProject
}