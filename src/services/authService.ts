import { getSupabaseClient } from './supabaseClient'
import { AuthResult, AuthError, AuthErrorCode, UserProfile } from '../types/auth'
import { User } from '@supabase/supabase-js'

class AuthService {
  private get supabase() {
    return getSupabaseClient()
  }

  async signUp(
    email: string, 
    password: string, 
    profileData?: Partial<UserProfile>
  ): Promise<AuthResult> {
    try {
      const { data, error } = await this.supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: profileData?.full_name || email,
            ...profileData
          }
        }
      })

      if (error) {
        return {
          success: false,
          error: this.mapSupabaseError(error)
        }
      }

      return {
        success: true,
        user: data.user,
        session: data.session
      }
    } catch (error) {
      return {
        success: false,
        error: new AuthError(AuthErrorCode.UNKNOWN_ERROR, 'Sign up failed', error)
      }
    }
  }

  async signIn(email: string, password: string): Promise<AuthResult> {
    try {
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        return {
          success: false,
          error: this.mapSupabaseError(error)
        }
      }

      // Update last sign in
      if (data.user) {
        await this.updateLastSignIn(data.user.id)
      }

      return {
        success: true,
        user: data.user,
        session: data.session
      }
    } catch (error) {
      return {
        success: false,
        error: new AuthError(AuthErrorCode.UNKNOWN_ERROR, 'Sign in failed', error)
      }
    }
  }

  async signInWithProvider(provider: 'google' | 'github'): Promise<AuthResult> {
    try {
      const { data, error } = await this.supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })

      if (error) {
        return {
          success: false,
          error: this.mapSupabaseError(error)
        }
      }

      return {
        success: true,
        user: null, // OAuth redirects, so no immediate user/session
        session: null
      }
    } catch (error) {
      return {
        success: false,
        error: new AuthError(AuthErrorCode.UNKNOWN_ERROR, 'OAuth sign in failed', error)
      }
    }
  }

  async signInWithMagicLink(email: string): Promise<AuthResult> {
    try {
      const { error } = await this.supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })

      if (error) {
        return {
          success: false,
          error: this.mapSupabaseError(error)
        }
      }

      return {
        success: true
      }
    } catch (error) {
      return {
        success: false,
        error: new AuthError(AuthErrorCode.UNKNOWN_ERROR, 'Magic link failed', error)
      }
    }
  }

  async signOut(): Promise<void> {
    await this.supabase.auth.signOut()
  }

  async getCurrentUser(): Promise<User | null> {
    const { data: { user } } = await this.supabase.auth.getUser()
    return user
  }

  async getUserProfile(userId: string): Promise<UserProfile | null> {
    const { data, error } = await this.supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error || !data) return null
    return data
  }

  async updateProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    const { data, error } = await this.supabase
      .from('user_profiles')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single()

    if (error) throw new AuthError(AuthErrorCode.UNKNOWN_ERROR, 'Profile update failed', error)
    return data
  }

  async updatePassword(currentPassword: string, newPassword: string): Promise<void> {
    const { error } = await this.supabase.auth.updateUser({
      password: newPassword
    })

    if (error) throw this.mapSupabaseError(error)
  }

  async resetPassword(email: string): Promise<void> {
    const { error } = await this.supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`
    })

    if (error) throw this.mapSupabaseError(error)
  }

  private async updateLastSignIn(userId: string): Promise<void> {
    await this.supabase
      .from('user_profiles')
      .update({ last_sign_in_at: new Date().toISOString() })
      .eq('id', userId)
  }

  private mapSupabaseError(error: any): AuthError {
    switch (error.message) {
      case 'Invalid login credentials':
        return new AuthError(AuthErrorCode.INVALID_CREDENTIALS, 'Invalid email or password')
      case 'Email not confirmed':
        return new AuthError(AuthErrorCode.EMAIL_NOT_CONFIRMED, 'Please confirm your email address')
      case 'User not found':
        return new AuthError(AuthErrorCode.USER_NOT_FOUND, 'No account found with this email')
      case 'Password should be at least 6 characters':
        return new AuthError(AuthErrorCode.WEAK_PASSWORD, 'Password must be at least 6 characters')
      case 'User already registered':
        return new AuthError(AuthErrorCode.EMAIL_ALREADY_TAKEN, 'An account with this email already exists')
      default:
        return new AuthError(AuthErrorCode.UNKNOWN_ERROR, error.message, error)
    }
  }
}

export const authService = new AuthService()
