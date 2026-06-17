export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
export const PRODUCT_API_BASE_URL = import.meta.env.VITE_PRODUCT_API_BASE_URL
export const COUPON_API_BASE_URL = import.meta.env.VITE_COUPON_API_BASE_URL
export const ORDER_API_BASE_URL = import.meta.env.VITE_ORDER_API_BASE_URL
export const AUTH_API_BASE_URL = import.meta.env.VITE_AUTH_API_BASE_URL
if (!API_BASE_URL) {
  throw new Error('Missing VITE_API_BASE_URL environment variable')
}
if (!PRODUCT_API_BASE_URL) {
  throw new Error('Missing VITE_PRODUCT_API_BASE_URL environment variable')
}
if (!COUPON_API_BASE_URL) {
  throw new Error('Missing VITE_COUPON_API_BASE_URL environment variable')
}
if (!ORDER_API_BASE_URL) {
  throw new Error('Missing VITE_ORDER_API_BASE_URL environment variable')
}
if (!AUTH_API_BASE_URL) {
  throw new Error('Missing VITE_AUTH_API_BASE_URL environment variable')
}