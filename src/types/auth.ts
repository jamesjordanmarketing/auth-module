import { User, Session } from '@supabase/supabase-js'

export interface UserProfile {
  id: string
  email: string
  full_name: string
  role: 'admin' | 'user' | 'viewer'
  organization_id?: string
  avatar_url?: string
  phone?: string
  timezone: string
  locale: string
  is_active: boolean
  auth_provider: string
  email_confirmed: boolean
  terms_accepted_at?: string
  privacy_accepted_at?: string
  last_sign_in_at?: string
  preferences: Record<string, any>
  created_at: string
  updated_at: string
}

export interface AuthResult {
  success: boolean
  user?: User | null
  session?: Session | null
  error?: AuthError
}

export interface AuthContextType {
  // User state
  user: User | null
  profile: UserProfile | null
  session: Session | null
  
  // Authentication states
  isLoading: boolean
  isAuthenticated: boolean
  isEmailConfirmed: boolean
  
  // Authentication methods
  signUp: (email: string, password: string, profile?: Partial<UserProfile>) => Promise<AuthResult>
  signIn: (email: string, password: string) => Promise<AuthResult>
  signInWithProvider: (provider: 'google' | 'github') => Promise<AuthResult>
  signInWithMagicLink: (email: string) => Promise<AuthResult>
  signOut: () => Promise<void>
  
  // Profile management
  updateProfile: (updates: Partial<UserProfile>) => Promise<UserProfile>
  updatePassword: (currentPassword: string, newPassword: string) => Promise<void>
  resetPassword: (email: string) => Promise<void>
  
  // Utility methods
  refreshSession: () => Promise<void>
  getCurrentUser: () => Promise<User | null>
}

export enum AuthErrorCode {
  INVALID_CREDENTIALS = 'invalid_credentials',
  EMAIL_NOT_CONFIRMED = 'email_not_confirmed',
  USER_NOT_FOUND = 'user_not_found',
  WEAK_PASSWORD = 'weak_password',
  EMAIL_ALREADY_TAKEN = 'email_already_taken',
  RATE_LIMITED = 'rate_limited',
  NETWORK_ERROR = 'network_error',
  UNKNOWN_ERROR = 'unknown_error'
}

export class AuthError extends Error {
  code: AuthErrorCode
  details?: any
  
  constructor(code: AuthErrorCode, message: string, details?: any) {
    super(message)
    this.name = 'AuthError'
    this.code = code
    this.details = details
  }
}
