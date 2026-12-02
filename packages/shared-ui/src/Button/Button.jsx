import './Button.css'

/**
 * Button component
 * variant: 'primary' | 'secondary' | 'danger' | 'ghost'
 * size:    'sm' | 'md' | 'lg'
 */
export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  fullWidth = false,
}) {
  return (
    <button
      type={type}
      className={[
        'mc-btn',
        `mc-btn--${variant}`,
        `mc-btn--${size}`,
        fullWidth ? 'mc-btn--full' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
