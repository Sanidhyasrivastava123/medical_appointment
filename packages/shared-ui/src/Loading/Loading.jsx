import './Loading.css'

/**
 * Loading — spinner shown while a remote MFE is being fetched by the shell.
 */
export default function Loading({ message = 'Loading…' }) {
  return (
    <div className="mc-loading">
      <div className="mc-loading__spinner" />
      <p className="mc-loading__message">{message}</p>
    </div>
  )
}
