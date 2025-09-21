'use client'

import { useMemo } from 'react'
import { getSupabaseClient } from '../services/supabaseClient'
import { useAuth } from './useAuth'

export function useSupabase() {
  const { session } = useAuth()

  const supabase = useMemo(() => {
    try {
      return getSupabaseClient()
    } catch (error) {
      console.warn('Supabase client not initialized')
      return null
    }
  }, [])

  return {
    supabase,
    session,
    isInitialized: !!supabase
  }
}
