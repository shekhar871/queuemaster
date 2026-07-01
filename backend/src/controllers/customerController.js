const customerModel = require('../models/customerModel');

function sendNotFound(res) {
  return res.status(404).json({ error: 'Customer not found' });
}

function getCustomers(req, res) {
  return res.json({ customers: customerModel.getActiveCustomers() });
}

function addCustomer(req, res) {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';

  if (!name) {
    return res.status(400).json({ error: 'Customer name is required' });
  }

  const customer = customerModel.createCustomer(name);
  return res.status(201).json({ customer });
}

function serveCustomer(req, res) {
  const customer = customerModel.markBeingServed(req.params.id);

  if (!customer) {
    return sendNotFound(res);
  }

  return res.json({ customer });
}

function completeCustomer(req, res) {
  const customer = customerModel.markCompleted(req.params.id);

  if (!customer) {
    return sendNotFound(res);
  }

  return res.json({ customer });
}

function deleteCustomer(req, res) {
  const customer = customerModel.removeCustomer(req.params.id);

  if (!customer) {
    return sendNotFound(res);
  }

  return res.json({ customer });
}

module.exports = {
  getCustomers,
  addCustomer,
  serveCustomer,
  completeCustomer,
  deleteCustomer
};
