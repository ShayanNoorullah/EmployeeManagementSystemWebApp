// Where the Express API lives. Set VITE_API_URL when the server runs somewhere
// other than the default local port.
export const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Employee photos are file names served by the API, or data URLs in demo mode.
export const imageUrl = (image) =>
  !image ? '' : /^(data:|https?:)/.test(image) ? image : `${API}/Images/${image}`

// True in the hosted demo build, where an in-browser backend replaces the API.
export const DEMO = import.meta.env.VITE_DEMO === 'true'
