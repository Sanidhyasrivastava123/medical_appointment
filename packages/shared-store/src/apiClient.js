import axios from 'axios'

/**
 * Reusable Axios instance configured for JSONPlaceholder API.
 * This instance is shared across all MFEs via Module Federation.
 * 
 * Configuration:
 * - Base URL: https://jsonplaceholder.typicode.com
 * - Timeout: 10 seconds
 * - Default headers: Content-Type application/json
 * - Request/Response interceptors for logging and error handling
 */
const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Request interceptor: log outgoing requests
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API Request] ${config.method.toUpperCase()} ${config.url}`, {
      params: config.params,
      data: config.data,
    })
    return config
  },
  (error) => {
    console.error('[API Request Error]', error)
    return Promise.reject(error)
  }
)

// Response interceptor: log responses and handle errors
apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.config.method.toUpperCase()} ${response.config.url}`, {
      status: response.status,
      data: response.data,
    })
    return response
  },
  (error) => {
    // Enhanced error handling
    if (error.response) {
      // Server responded with error status
      console.error('[API Response Error]', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
        url: error.config?.url,
      })
    } else if (error.request) {
      // Request made but no response received (network error, timeout)
      console.error('[API Network Error]', {
        message: error.message,
        url: error.config?.url,
      })
    } else {
      // Error in request setup
      console.error('[API Setup Error]', error.message)
    }
    return Promise.reject(error)
  }
)

export default apiClient
