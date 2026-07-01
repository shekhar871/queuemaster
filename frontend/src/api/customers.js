const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

export function fetchCustomers() {
  return request('/api/customers');
}

export function addCustomer(name) {
  return request('/api/customers', {
    method: 'POST',
    body: JSON.stringify({ name })
  });
}

export function serveCustomer(id) {
  return request(`/api/customers/${id}/serve`, {
    method: 'PATCH'
  });
}

export function completeCustomer(id) {
  return request(`/api/customers/${id}/complete`, {
    method: 'PATCH'
  });
}

export function removeCustomer(id) {
  return request(`/api/customers/${id}`, {
    method: 'DELETE'
  });
}
