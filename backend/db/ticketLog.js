const mongoose = require('mongoose');
const customerSchema = new mongoose.Schema({

});

const Customer = mongoose.model("customers", customerSchema);
module.exports = Customer;