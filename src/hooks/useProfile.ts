'use client'

import { useAuth } from './useAuth'
import { UserProfile } from '../types/auth'

export function useProfile() {
  const { 
    profile, 
    updateProfile, 
    isLoading, 
    isAuthenticated 
  } = useAuth()

  const updateProfileData = async (updates: Partial<UserProfile>) => {
    if (!isAuthenticated) {
      throw new Error('User not authenticated')
    }
    return updateProfile(updates)
  }

  return {
    profile,
    updateProfile: updateProfileData,
    isLoading,
    isAuthenticated,
    hasProfile: !!profile
  }
}
