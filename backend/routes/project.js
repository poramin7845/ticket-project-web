const express = require("express");
const router = express.Router();
const { addProject, getAllProject, getProject,
    updateProject,deleteProject } = require('../handlers/project-handler');

router.post("", async (req, res) => {
    let model = req.body;
    let result = await addProject(model);
    res.send(result);
});

router.get("", async (req, res) => {
    let result = await getAllProject();
    res.send(result);
});

router.get("/:id", async (req, res) => {
    let result = await getProject(req.params["id"]);
    res.send(result);
})

router.put("/:id", async (req, res) => {
    await updateProject(req.params["id"], req.body);
    res.send({ message: "Project updated successfully" });
})

router.delete("/:id", async (req, res) => {
    await deleteProject(req.params["id"]);
    res.send({ message: "Project deleted successfully" });
})

module.exports = router;