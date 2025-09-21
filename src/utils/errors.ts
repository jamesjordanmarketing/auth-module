import { AuthError, AuthErrorCode } from '../types/auth'

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AuthError) {
    return error.message
  }
  
  if (error instanceof Error) {
    return error.message
  }
  
  if (typeof error === 'string') {
    return error
  }
  
  return 'An unexpected error occurred'
}

export const isAuthError = (error: unknown): error is AuthError => {
  return error instanceof AuthError
}

export const createAuthError = (
  code: AuthErrorCode, 
  message: string, 
  details?: any
): AuthError => {
  return new AuthError(code, message, details)
}

export const handleAuthError = (error: unknown): AuthError => {
  if (isAuthError(error)) {
    return error
  }
  
  return createAuthError(
    AuthErrorCode.UNKNOWN_ERROR,
    getErrorMessage(error),
    error
  )
}
