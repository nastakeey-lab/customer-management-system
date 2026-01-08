const db = require("../config/db");

exports.createCustomer = async (data) => {
  const sql = "INSERT INTO customers (name,email,phone,address) VALUES (?,?,?,?)";
  const [result] = await db.query(sql, [
    data.name, data.email, data.phone, data.address
  ]);
  return result;
};

exports.getAllCustomers = async () => {
  const [rows] = await db.query("SELECT * FROM customers");
  return rows;
};

exports.getCustomerById = async (id) => {
  const [rows] = await db.query("SELECT * FROM customers WHERE id=?", [id]);
  return rows[0];
};

exports.updateCustomer = async (id, data) => {
  const sql = "UPDATE customers SET name=?, email=?, phone=?, address=? WHERE id=?";
  return db.query(sql, [
    data.name, data.email, data.phone, data.address, id
  ]);
};

exports.deleteCustomer = async (id) => {
  return db.query("DELETE FROM customers WHERE id=?", [id]);
};