'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from './useAuth'

interface UseAuthGuardOptions {
  requiredRoles?: string[]
  redirectTo?: string
  requireEmailConfirmation?: boolean
}

export function useAuthGuard(options: UseAuthGuardOptions = {}) {
  const {
    requiredRoles = [],
    redirectTo = '/signin',
    requireEmailConfirmation = false
  } = options

  const { 
    isAuthenticated, 
    isLoading, 
    profile, 
    isEmailConfirmed 
  } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return

    // Not authenticated
    if (!isAuthenticated) {
      router.push(redirectTo)
      return
    }

    // Email confirmation required
    if (requireEmailConfirmation && !isEmailConfirmed) {
      router.push('/auth/confirm-email')
      return
    }

    // Role check
    if (requiredRoles.length > 0 && profile) {
      if (!requiredRoles.includes(profile.role)) {
        router.push('/unauthorized')
        return
      }
    }
  }, [
    isAuthenticated, 
    isLoading, 
    profile, 
    isEmailConfirmed,
    requiredRoles,
    redirectTo,
    requireEmailConfirmation,
    router
  ])

  return {
    isAuthenticated,
    isLoading,
    profile,
    isEmailConfirmed,
    hasRequiredRole: requiredRoles.length === 0 || 
      (profile ? requiredRoles.includes(profile.role) : false)
  }
}
