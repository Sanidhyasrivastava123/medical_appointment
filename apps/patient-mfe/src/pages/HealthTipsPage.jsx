import { useState, useEffect } from 'react'
import { fetchHealthTips } from '@mediconnect/shared-store'
import './HealthTipsPage.css'

const PAGE_SIZE = 6

/**
 * HealthTipsPage — demonstrates real Axios GET integration.
 *
 * Data source: GET https://jsonplaceholder.typicode.com/posts
 * JSONPlaceholder posts are displayed as health tip articles.
 *
 * Hooks used:
 *   - useState  → tips (fetched data), loading, error, page (pagination)
 *   - useEffect → triggers fetchHealthTips() on mount; cleans up with
 *                 isMounted flag to avoid state updates on unmounted component
 */
export default function HealthTipsPage() {
  const [tips, setTips]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const [page, setPage]       = useState(1)

  useEffect(() => {
    let isMounted = true

    async function loadTips() {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchHealthTips()          // real Axios GET /posts
        if (isMounted) {
          setTips(data)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load health tips. Please try again.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadTips()

    return () => {
      isMounted = false                               // cleanup: prevent stale state updates
    }
  }, [])                                              // empty deps → fetch once on mount

  // ─── Loading state ───────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="health-tips__state-wrapper">
        <div className="health-tips__spinner" aria-label="Loading health tips" />
        <p className="health-tips__state-text">Loading health tips…</p>
      </div>
    )
  }

  // ─── Error state ─────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="health-tips__state-wrapper health-tips__state-wrapper--error">
        <span className="health-tips__state-icon">⚠️</span>
        <p className="health-tips__state-text">{error}</p>
        <button
          className="health-tips__retry-btn"
          onClick={() => {
            setPage(1)
            setError(null)
            setLoading(true)
            fetchHealthTips()
              .then(data => { setTips(data); setLoading(false) })
              .catch(err => { setError(err.message); setLoading(false) })
          }}
        >
          Retry
        </button>
      </div>
    )
  }

  // ─── Pagination ──────────────────────────────────────────────────────────
  const totalPages  = Math.ceil(tips.length / PAGE_SIZE)
  const start       = (page - 1) * PAGE_SIZE
  const visibleTips = tips.slice(start, start + PAGE_SIZE)

  return (
    <div className="health-tips">
      <div className="health-tips__header">
        <div>
          <h1 className="health-tips__title">Health Tips</h1>
          <p className="health-tips__subtitle">
            {tips.length} articles fetched live via Axios from JSONPlaceholder API
          </p>
        </div>
        <span className="health-tips__api-badge">
          🌐 Live API
        </span>
      </div>

      {/* API source info banner */}
      <div className="health-tips__info-banner">
        <span className="health-tips__info-icon">ℹ️</span>
        <span>
          Data source:{' '}
          <code className="health-tips__code">
            GET https://jsonplaceholder.typicode.com/posts
          </code>{' '}
          — fetched with Axios on component mount via <code className="health-tips__code">useEffect</code>
        </span>
      </div>

      {/* Tips grid */}
      <div className="health-tips__grid">
        {visibleTips.map(tip => (
          <article key={tip.id} className="health-tips__card">
            <div className="health-tips__card-id">#{tip.id}</div>
            <h3 className="health-tips__card-title">{tip.title}</h3>
            <p className="health-tips__card-body">{tip.body}</p>
            <div className="health-tips__card-meta">
              <span className="health-tips__card-tag">Health &amp; Wellness</span>
              <span className="health-tips__card-author">Dr. Provider #{tip.userId}</span>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination controls */}
      <div className="health-tips__pagination">
        <button
          className="health-tips__page-btn"
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          ← Previous
        </button>
        <span className="health-tips__page-info">
          Page {page} of {totalPages}
        </span>
        <button
          className="health-tips__page-btn"
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Next →
        </button>
      </div>
    </div>
  )
}
