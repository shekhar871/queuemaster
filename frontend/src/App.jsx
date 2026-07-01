import { useEffect, useState } from 'react';
import {
  addCustomer,
  completeCustomer,
  fetchCustomers,
  removeCustomer,
  serveCustomer
} from './api/customers';
import CustomerForm from './components/CustomerForm.jsx';
import QueueList from './components/QueueList.jsx';

function App() {
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [busyCustomerId, setBusyCustomerId] = useState(null);
  const [error, setError] = useState('');

  async function loadCustomers() {
    setIsLoading(true);
    setError('');

    try {
      const data = await fetchCustomers();
      setCustomers(data.customers);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  async function handleAddCustomer(name) {
    setIsSubmitting(true);
    setError('');

    try {
      await addCustomer(name);
      await loadCustomers();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function updateCustomer(action, id) {
    setBusyCustomerId(id);
    setError('');

    try {
      await action(id);
      await loadCustomers();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyCustomerId(null);
    }
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Small business queue manager</p>
          <h1>QueueMaster</h1>
        </div>
        <span className="queue-count">{customers.length} active</span>
      </header>

      <CustomerForm onAddCustomer={handleAddCustomer} isSubmitting={isSubmitting} />

      {error && <div className="error-message">{error}</div>}

      <section className="queue-section">
        <div className="section-heading">
          <h2>Current Queue</h2>
          <button type="button" className="secondary-button" onClick={loadCustomers}>
            Refresh
          </button>
        </div>

        {isLoading ? (
          <p className="loading-message">Loading queue...</p>
        ) : (
          <QueueList
            customers={customers}
            onServe={(id) => updateCustomer(serveCustomer, id)}
            onComplete={(id) => updateCustomer(completeCustomer, id)}
            onRemove={(id) => updateCustomer(removeCustomer, id)}
            busyCustomerId={busyCustomerId}
          />
        )}
      </section>
    </main>
  );
}

export default App;
