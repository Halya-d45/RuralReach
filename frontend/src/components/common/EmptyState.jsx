import { SearchX } from 'lucide-react';

export default function EmptyState({ icon: Icon = SearchX, title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        <Icon size={26} />
      </div>
      <h3 style={{ margin: 0 }}>{title}</h3>
      {description ? <p style={{ maxWidth: 460, margin: 0 }}>{description}</p> : null}
      {action ? <div style={{ marginTop: '0.5rem' }}>{action}</div> : null}
    </div>
  );
}

