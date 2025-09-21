// Components
export { AuthProvider } from './components/AuthProvider'
export { ProtectedRoute } from './components/ProtectedRoute'
export { SignInForm } from './components/SignInForm'
export { SignUpForm } from './components/SignUpForm'
export { ProfileForm } from './components/ProfileForm'
export { LoadingSpinner } from './components/LoadingSpinner'

// Hooks
export { useAuth } from './hooks/useAuth'
export { useAuthGuard } from './hooks/useAuthGuard'
export { useProfile } from './hooks/useProfile'
export { useSupabase } from './hooks/useSupabase'

// Services
export { authService } from './services/authService'
export { createSupabaseClient, getSupabaseClient } from './services/supabaseClient'

// Types
export type {
  UserProfile,
  AuthResult,
  AuthContextType
} from './types/auth'

export {
  AuthError,
  AuthErrorCode
} from './types/auth'

// Utilities
export {
  validateEmail,
  validatePassword,
  validatePhone,
  validateRequired
} from './utils/validation'

export {
  AUTH_ROUTES,
  DEFAULT_REDIRECTS,
  USER_ROLES,
  AUTH_PROVIDERS,
  TIMEZONES,
  LOCALES
} from './utils/constants'

export {
  getErrorMessage,
  isAuthError,
  createAuthError,
  handleAuthError
} from './utils/errors'

export {
  storage,
  getStorageItem,
  setStorageItem
} from './utils/storage'
