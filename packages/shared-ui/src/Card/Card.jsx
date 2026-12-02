import './Card.css'

/**
 * Card component — white rounded container with optional title and actions.
 */
export default function Card({ title, children, actions, className = '' }) {
  return (
    <div className={`mc-card ${className}`}>
      {title && (
        <div className="mc-card__header">
          <h3 className="mc-card__title">{title}</h3>
          {actions && <div className="mc-card__actions">{actions}</div>}
        </div>
      )}
      <div className="mc-card__body">{children}</div>
    </div>
  )
}
