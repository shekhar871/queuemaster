function formatTime(isoDate) {
  return new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(new Date(isoDate));
}

function CustomerCard({ customer, position, onServe, onComplete, onRemove, isBusy }) {
  const isBeingServed = customer.status === 'being-served';

  return (
    <li className={`customer-card ${isBeingServed ? 'is-being-served' : ''}`}>
      <div className="customer-details">
        <div className="customer-header">
          <span className="queue-position">#{position}</span>
          <h2>{customer.name}</h2>
          <span className={`status-badge ${customer.status}`}>
            {isBeingServed ? 'Being served' : 'Waiting'}
          </span>
        </div>
        <p>Added at {formatTime(customer.createdAt)}</p>
      </div>

      <div className="customer-actions">
        <button
          type="button"
          onClick={() => onServe(customer.id)}
          disabled={isBusy || isBeingServed}
        >
          Mark as Being Served
        </button>
        <button type="button" onClick={() => onComplete(customer.id)} disabled={isBusy}>
          Complete
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => onRemove(customer.id)}
          disabled={isBusy}
        >
          Remove
        </button>
      </div>
    </li>
  );
}

export default CustomerCard;
