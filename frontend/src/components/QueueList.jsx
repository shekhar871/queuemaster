import CustomerCard from './CustomerCard.jsx';

function QueueList({ customers, onServe, onComplete, onRemove, busyCustomerId }) {
  if (customers.length === 0) {
    return (
      <section className="empty-state">
        <h2>No customers waiting</h2>
        <p>Add the next customer to start the queue.</p>
      </section>
    );
  }

  return (
    <ul className="queue-list">
      {customers.map((customer, index) => (
        <CustomerCard
          key={customer.id}
          customer={customer}
          position={index + 1}
          onServe={onServe}
          onComplete={onComplete}
          onRemove={onRemove}
          isBusy={busyCustomerId === customer.id}
        />
      ))}
    </ul>
  );
}

export default QueueList;
