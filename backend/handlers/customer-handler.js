const Customer = require("../db/customer");

async function addCustomer(model) {
    let customer = new Customer({ ...model });
    await customer.save();
    return customer.toObject();
}

async function getAllCustomer() {
    let customers = await Customer.find();
    return customers.map((x) => x.toObject());
}

async function getCustomer(id) {
    let customer = await Customer.findById(id);
    return customer.map((x) => x.toObject());
}

async function updateCustomer(id,model) {
    await Customer.findByIdAndUpdate(id,model);
    return;
}

async function deleteCustomer(id) {
    await Customer.findByIdAndDelete(id);
    return;
}

module.exports = {
    addCustomer,
    getAllCustomer,
    updateCustomer,
    deleteCustomer,
    getCustomer
}