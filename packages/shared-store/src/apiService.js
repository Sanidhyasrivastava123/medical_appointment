import apiClient from './apiClient.js'

/**
 * API service using JSONPlaceholder (https://jsonplaceholder.typicode.com).
 * 
 * JSONPlaceholder is a free fake REST API used here as a stand-in
 * for a real healthcare content API. Each function returns the
 * resolved Axios response data, letting callers work with the
 * payload directly without unwrapping .data themselves.
 */

// ─── Posts (used as "Health Tips" in Patient MFE) ───────────────────────────

/**
 * Fetch all health tip posts.
 * GET /posts
 * Returns an array of 100 post objects: { id, userId, title, body }
 */
export async function fetchHealthTips() {
  const response = await apiClient.get('/posts')
  return response.data
}

/**
 * Fetch a single health tip post by id.
 * GET /posts/:id
 */
export async function fetchHealthTipById(id) {
  const response = await apiClient.get(`/posts/${id}`)
  return response.data
}

// ─── Users (used as mock healthcare provider directory) ──────────────────────

/**
 * Fetch all users (mock healthcare providers).
 * GET /users
 * Returns an array of 10 user objects with name, email, phone, address, company.
 */
export async function fetchProviders() {
  const response = await apiClient.get('/users')
  return response.data
}

// ─── Todos (used as patient task reminders) ──────────────────────────────────

/**
 * Fetch todos (task reminders) for a specific user.
 * GET /todos?userId=:userId
 */
export async function fetchRemindersForUser(userId) {
  const response = await apiClient.get('/todos', { params: { userId } })
  return response.data
}
