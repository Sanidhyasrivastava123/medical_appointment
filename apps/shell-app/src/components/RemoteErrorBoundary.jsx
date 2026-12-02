import React from 'react'
import './RemoteErrorBoundary.css'

/**
 * Error boundary specifically for remote MFE load failures.
 * If a remote server is not running, this shows a friendly message
 * instead of crashing the entire shell app.
 */
export default class RemoteErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error(`[RemoteErrorBoundary] ${this.props.remoteName} failed to load:`, error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="remote-error">
          <div className="remote-error__icon">⚠️</div>
          <h2 className="remote-error__title">
            {this.props.remoteName} is unavailable
          </h2>
          <p className="remote-error__message">
            The remote application could not be loaded. Make sure its dev server
            is running, then refresh the page.
          </p>
          <code className="remote-error__detail">
            {this.state.error?.message}
          </code>
          <button
            className="remote-error__btn"
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            Try Again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
