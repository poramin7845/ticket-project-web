const express = require("express");
const router = express.Router();
const { addCustomer, getAllCustomer, getCustomer,
    updateCustomer,deleteCustomer } = require('../handlers/customer-handler');

router.post("", async (req, res) => {
    let model = req.body;
    let result = await addCustomer(model);
    res.send(result);
});

router.get("", async (req, res) => {
    let result = await getAllCustomer();
    res.send(result);
});

router.get("/:id", async (req, res) => {
    let result = await getCustomer(req.params["id"]);
    res.send(result);
})

router.put("/:id", async (req, res) => {
    await updateCustomer(req.params["id"], req.body);
    res.send({ message: "Customer updated successfully" });
})

router.delete("/:id", async (req, res) => {
    await deleteCustomer(req.params["id"]);
    res.send({ message: "Customer deleted successfully" });
})

module.exports = router;