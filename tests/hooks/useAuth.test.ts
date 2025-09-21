import { renderHook, act } from '@testing-library/react'
import { useAuth } from '../../src/hooks/useAuth'
import React from 'react'

// Mock AuthProvider context
const mockContextValue = {
  user: null,
  profile: null,
  session: null,
  isLoading: false,
  isAuthenticated: false,
  isEmailConfirmed: false,
  signUp: jest.fn(),
  signIn: jest.fn(),
  signInWithProvider: jest.fn(),
  signInWithMagicLink: jest.fn(),
  signOut: jest.fn(),
  updateProfile: jest.fn(),
  updatePassword: jest.fn(),
  resetPassword: jest.fn(),
  refreshSession: jest.fn(),
  getCurrentUser: jest.fn()
}

jest.mock('../../src/components/AuthProvider', () => ({
  AuthContext: {
    Consumer: ({ children }: { children: (value: any) => React.ReactNode }) => 
      children(mockContextValue)
  }
}))

describe('useAuth', () => {
  test('returns auth context values', () => {
    const { result } = renderHook(() => useAuth())
    
    expect(result.current.user).toBe(null)
    expect(result.current.isLoading).toBe(false)
    expect(result.current.isAuthenticated).toBe(false)
    expect(typeof result.current.signIn).toBe('function')
    expect(typeof result.current.signOut).toBe('function')
  })

  test('provides all expected methods', () => {
    const { result } = renderHook(() => useAuth())
    
    expect(result.current).toHaveProperty('signUp')
    expect(result.current).toHaveProperty('signIn')
    expect(result.current).toHaveProperty('signInWithProvider')
    expect(result.current).toHaveProperty('signInWithMagicLink')
    expect(result.current).toHaveProperty('signOut')
    expect(result.current).toHaveProperty('updateProfile')
    expect(result.current).toHaveProperty('updatePassword')
    expect(result.current).toHaveProperty('resetPassword')
  })
})
