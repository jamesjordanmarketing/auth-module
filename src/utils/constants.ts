export const AUTH_STORAGE_KEY = 'brighthub-auth'

export const AUTH_ROUTES = {
  SIGNIN: '/signin',
  SIGNUP: '/signup',
  RESET_PASSWORD: '/auth/reset-password',
  CONFIRM_EMAIL: '/auth/confirm-email',
  CALLBACK: '/auth/callback'
} as const

export const DEFAULT_REDIRECTS = {
  AFTER_SIGNIN: '/dashboard',
  AFTER_SIGNUP: '/dashboard',
  AFTER_SIGNOUT: '/',
  UNAUTHORIZED: '/unauthorized'
} as const

export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  VIEWER: 'viewer'
} as const

export const AUTH_PROVIDERS = {
  EMAIL: 'email',
  GOOGLE: 'google',
  GITHUB: 'github'
} as const

export const TIMEZONES = [
  { value: 'UTC', label: 'UTC' },
  { value: 'America/New_York', label: 'Eastern Time' },
  { value: 'America/Chicago', label: 'Central Time' },
  { value: 'America/Denver', label: 'Mountain Time' },
  { value: 'America/Los_Angeles', label: 'Pacific Time' },
  { value: 'Europe/London', label: 'London' },
  { value: 'Europe/Paris', label: 'Paris' },
  { value: 'Asia/Tokyo', label: 'Tokyo' }
] as const

export const LOCALES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
  { value: 'ja', label: '日本語' }
] as const
