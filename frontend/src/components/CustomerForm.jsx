import { useState } from 'react';

function CustomerForm({ onAddCustomer, isSubmitting }) {
  const [name, setName] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    await onAddCustomer(name);
    setName('');
  }

  return (
    <form className="customer-form" onSubmit={handleSubmit}>
      <label htmlFor="customer-name">Customer name</label>
      <div className="form-row">
        <input
          id="customer-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter customer name"
          disabled={isSubmitting}
        />
        <button type="submit" disabled={isSubmitting || !name.trim()}>
          {isSubmitting ? 'Adding...' : 'Add to Queue'}
        </button>
      </div>
    </form>
  );
}

export default CustomerForm;
