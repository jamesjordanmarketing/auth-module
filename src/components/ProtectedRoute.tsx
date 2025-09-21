'use client'

import React, { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../hooks/useAuth'
import { LoadingSpinner } from './LoadingSpinner'

interface ProtectedRouteProps {
  children: ReactNode
  requiredRoles?: string[]
  fallbackComponent?: React.ComponentType
  redirectTo?: string
}

export function ProtectedRoute({
  children,
  requiredRoles = [],
  fallbackComponent: FallbackComponent,
  redirectTo = '/signin'
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, profile } = useAuth()
  const router = useRouter()

  // Show loading spinner while checking auth
  if (isLoading) {
    return <LoadingSpinner />
  }

  // Redirect if not authenticated
  if (!isAuthenticated) {
    router.push(redirectTo)
    return null
  }

  // Check role requirements
  if (requiredRoles.length > 0 && profile) {
    if (!requiredRoles.includes(profile.role)) {
      if (FallbackComponent) {
        return <FallbackComponent />
      }
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
            <p className="text-gray-600">You don't have permission to access this page.</p>
          </div>
        </div>
      )
    }
  }

  return <>{children}</>
}
