const { randomUUID } = require('crypto');

const activeCustomers = [];
const completedCustomers = [];

function createCustomer(name) {
  const now = new Date().toISOString();
  const customer = {
    id: randomUUID(),
    name,
    status: 'waiting',
    createdAt: now,
    updatedAt: now
  };

  activeCustomers.push(customer);
  return customer;
}

function getActiveCustomers() {
  const statusOrder = {
    waiting: 0,
    'being-served': 1
  };

  return [...activeCustomers].sort((a, b) => {
    const statusDifference = statusOrder[a.status] - statusOrder[b.status];

    if (statusDifference !== 0) {
      return statusDifference;
    }

    return new Date(a.createdAt) - new Date(b.createdAt);
  });
}

function getCustomerById(id) {
  return activeCustomers.find((customer) => customer.id === id);
}

function markBeingServed(id) {
  const customer = getCustomerById(id);

  if (!customer) {
    return null;
  }

  customer.status = 'being-served';
  customer.updatedAt = new Date().toISOString();
  return customer;
}

function markCompleted(id) {
  const customerIndex = activeCustomers.findIndex((customer) => customer.id === id);

  if (customerIndex === -1) {
    return null;
  }

  const [customer] = activeCustomers.splice(customerIndex, 1);
  const completedCustomer = {
    ...customer,
    status: 'completed',
    updatedAt: new Date().toISOString()
  };

  completedCustomers.push(completedCustomer);
  return completedCustomer;
}

function removeCustomer(id) {
  const customerIndex = activeCustomers.findIndex((customer) => customer.id === id);

  if (customerIndex === -1) {
    return null;
  }

  const [removedCustomer] = activeCustomers.splice(customerIndex, 1);
  return removedCustomer;
}

module.exports = {
  createCustomer,
  getActiveCustomers,
  markBeingServed,
  markCompleted,
  removeCustomer
};
