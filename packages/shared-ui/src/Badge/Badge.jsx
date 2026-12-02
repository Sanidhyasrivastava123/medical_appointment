import './Badge.css'

/**
 * Badge — colored pill for statuses, counts, and labels.
 * variant: 'pending' | 'accepted' | 'rejected' | 'completed' |
 *          'info' | 'success' | 'warning' | 'error' | 'neutral'
 */
export default function Badge({ text, variant = 'neutral' }) {
  return (
    <span className={`mc-badge mc-badge--${variant}`}>{text}</span>
  )
}
