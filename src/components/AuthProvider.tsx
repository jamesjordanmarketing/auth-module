'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { createSupabaseClient } from '../services/supabaseClient'
import { authService } from '../services/authService'
import { AuthContextType, UserProfile, AuthResult } from '../types/auth'

interface AuthProviderProps {
  children: ReactNode
  supabaseUrl: string
  supabaseKey: string
  redirectTo?: string
  autoCreateProfile?: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({
  children,
  supabaseUrl,
  supabaseKey,
  redirectTo = '/dashboard',
  autoCreateProfile = true
}: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize Supabase client
  useEffect(() => {
    createSupabaseClient(supabaseUrl, supabaseKey)
  }, [supabaseUrl, supabaseKey])

  // Set up auth state listener
  useEffect(() => {
    const supabase = createSupabaseClient(supabaseUrl, supabaseKey)
    
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      setUser(session?.user ?? null)
      
      if (session?.user) {
        const profile = await authService.getUserProfile(session.user.id)
        setProfile(profile)
      }
      
      setIsLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        
        if (session?.user) {
          const profile = await authService.getUserProfile(session.user.id)
          setProfile(profile)
        } else {
          setProfile(null)
        }
        
        setIsLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [supabaseUrl, supabaseKey])

  const signUp = async (
    email: string,
    password: string,
    profileData?: Partial<UserProfile>
  ): Promise<AuthResult> => {
    setIsLoading(true)
    try {
      return await authService.signUp(email, password, profileData)
    } finally {
      setIsLoading(false)
    }
  }

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    setIsLoading(true)
    try {
      return await authService.signIn(email, password)
    } finally {
      setIsLoading(false)
    }
  }

  const signInWithProvider = async (provider: 'google' | 'github'): Promise<AuthResult> => {
    setIsLoading(true)
    try {
      return await authService.signInWithProvider(provider)
    } finally {
      setIsLoading(false)
    }
  }

  const signInWithMagicLink = async (email: string): Promise<AuthResult> => {
    setIsLoading(true)
    try {
      return await authService.signInWithMagicLink(email)
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = async (): Promise<void> => {
    setIsLoading(true)
    try {
      await authService.signOut()
    } finally {
      setIsLoading(false)
    }
  }

  const updateProfile = async (updates: Partial<UserProfile>): Promise<UserProfile> => {
    if (!user) throw new Error('No user logged in')
    const updatedProfile = await authService.updateProfile(user.id, updates)
    setProfile(updatedProfile)
    return updatedProfile
  }

  const updatePassword = async (currentPassword: string, newPassword: string): Promise<void> => {
    return authService.updatePassword(currentPassword, newPassword)
  }

  const resetPassword = async (email: string): Promise<void> => {
    return authService.resetPassword(email)
  }

  const refreshSession = async (): Promise<void> => {
    const supabase = createSupabaseClient(supabaseUrl, supabaseKey)
    await supabase.auth.refreshSession()
  }

  const getCurrentUser = async (): Promise<User | null> => {
    return authService.getCurrentUser()
  }

  const contextValue: AuthContextType = {
    user,
    profile,
    session,
    isLoading,
    isAuthenticated: !!user,
    isEmailConfirmed: user?.email_confirmed_at != null,
    signUp,
    signIn,
    signInWithProvider,
    signInWithMagicLink,
    signOut,
    updateProfile,
    updatePassword,
    resetPassword,
    refreshSession,
    getCurrentUser
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
