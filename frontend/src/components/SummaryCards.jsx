
import './SummaryCards.css';

export function SummaryCards({ stats }) {
  const cards = [
    {
      label: 'Total Issues',
      value: stats.total,
      icon: '📌',
      tone: 'total',
      color: 'var(--text-primary)',
    },
    {
      label: 'Open',
      value: stats.open,
      icon: '🟢',
      tone: 'open',
      color: 'var(--success)',
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: '🔵',
      tone: 'progress',
      color: 'var(--info)',
    },
    {
      label: 'Resolved',
      value: stats.resolved,
      icon: '✅',
      tone: 'resolved',
      color: 'var(--brand-primary)',
    },
  ];

  return (
    <section className="summary-cards" aria-label="Issue summary statistics">
      {cards.map((card, index) => (
        <article
          key={index}
          className="summary-card"
          data-tone={card.tone}
          aria-label={`${card.label}: ${card.value}`}
        >
          <div className="card-icon">
            <span aria-hidden="true">{card.icon}</span>
          </div>
          <div className="card-content">
            <p className="card-label">{card.label}</p>
            <p className="card-value" style={{ color: card.color }}>
              {card.value}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}