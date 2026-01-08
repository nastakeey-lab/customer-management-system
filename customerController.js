const Customer = require("../models/customerModel");

// CREATE
exports.create = async (req, res) => {
  try {
    const result = await Customer.createCustomer(req.body);
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: "Create failed" });
  }
};

// READ ALL
exports.getAll = async (req, res) => {
  try {
    const customers = await Customer.getAllCustomers();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
};

// READ ONE
exports.getOne = async (req, res) => {
  try {
    const customer = await Customer.getCustomerById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: "Fetch one failed" });
  }
};

// UPDATE
exports.update = async (req, res) => {
  try {
    await Customer.updateCustomer(req.params.id, req.body);
    res.json({ message: "Customer updated" });
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
};

// DELETE
exports.remove = async (req, res) => {
  try {
    await Customer.deleteCustomer(req.params.id);
    res.json({ message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
};