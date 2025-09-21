# Authentication Module Implementation Specification v4A - Foundation

**Date:** 2025-09-20  
**Target Location:** `C:\Users\james\Master\BrightHub\BRun\auth-module\`  
**Implementation Agent:** Next Coding Session  
**Purpose:** Build the core foundation of the Supabase authentication module

---

## IMPLEMENTATION DIRECTIVE FOR CODING AGENT

You are implementing **Part A - Foundation** of a production-ready Supabase authentication module. This part focuses on creating the core infrastructure: project setup, database integration, and core authentication services.

**IMPORTANT**: This is Part A of a 2-part implementation. Part B will add UI components and complete the package.

### PROJECT CONTEXT
- **Current Location**: You are working in `C:\Users\james\Master\BrightHub\BRun\auth-module\`  
- **Target Integration**: Must support the categ-module at `C:\Users\james\Master\BrightHub\BRun\categ-module\`
- **Database Strategy**: **CRITICAL** - Use existing Supabase project, extend existing tables, maintain data relationships
- **Architecture**: Standalone npm package using Supabase Auth infrastructure
- **Integration Method**: File dependency (`"file:../auth-module"`) during development

---

## PHASE 1: PROJECT SETUP & INITIALIZATION

### Step 1.1: Initialize Project Structure

Create the following exact directory structure in the auth-module folder:

```
C:\Users\james\Master\BrightHub\BRun\auth-module\
├── package.json
├── tsconfig.json
├── README.md
├── .gitignore
├── .env.example
├── src/
│   ├── index.ts                          # Main export file (Part A basics)
│   ├── components/
│   │   └── AuthProvider.tsx              # Core context provider
│   ├── hooks/
│   │   └── useAuth.ts                    # Primary auth hook
│   ├── services/
│   │   ├── authService.ts                # Core auth operations
│   │   ├── profileService.ts             # Profile CRUD
│   │   ├── supabaseClient.ts             # Supabase client setup
│   │   └── storageService.ts             # Local storage utilities
│   ├── types/
│   │   ├── auth.ts                       # Auth-related types
│   │   ├── profile.ts                    # User profile types
│   │   └── errors.ts                     # Error types
│   └── utils/
│       ├── validation.ts                 # Form validation
│       ├── constants.ts                  # Auth constants
│       ├── errors.ts                     # Error handling
│       └── storage.ts                    # Storage utilities
├── database/
│   ├── schema-extensions.sql             # Extensions to existing database
│   └── setup-instructions.md             # Database setup instructions
└── tests/
    ├── jest.config.js
    ├── setup.ts
    └── services/
        └── authService.test.ts           # Basic service tests
```

### Step 1.2: Initialize Package.json

Create `package.json` with these exact specifications:

```json
{
  "name": "@brighthub/auth-module",
  "version": "1.0.0",
  "description": "Reusable Supabase authentication module for Next.js applications",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist",
    "database",
    "README.md"
  ],
  "scripts": {
    "build": "tsc && tsc-alias",
    "dev": "tsc --watch",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "lint": "eslint src --ext .ts,.tsx",
    "type-check": "tsc --noEmit",
    "clean": "rm -rf dist"
  },
  "peerDependencies": {
    "react": "^18.0.0",
    "next": "^14.0.0",
    "@supabase/supabase-js": "^2.39.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/node": "^20.0.0",
    "@types/jest": "^29.0.0",
    "typescript": "^5.0.0",
    "tsc-alias": "^1.8.0",
    "jest": "^29.0.0",
    "ts-jest": "^29.0.0",
    "eslint": "^8.0.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0"
  },
  "dependencies": {
    "zustand": "^4.4.0"
  },
  "keywords": [
    "authentication",
    "supabase",
    "nextjs",
    "react",
    "auth",
    "reusable"
  ],
  "author": "BrightHub",
  "license": "MIT"
}
```

### Step 1.3: TypeScript Configuration

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "ES6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": false,
    "esModuleInterop": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "declaration": true,
    "outDir": "./dist",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

### Step 1.4: Create .gitignore

Create `.gitignore`:

```gitignore
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Production
dist/
build/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# Testing
coverage/

# Logs
logs
*.log
```

---

## PHASE 2: SUPABASE INTEGRATION SETUP

### Step 2.1: Use Existing Supabase Project

**CRITICAL DIRECTIVE**: You MUST use the existing Supabase project from categ-module. Do NOT create a new Supabase project.

**Provided Credentials**:
- **Supabase URL**: `https://hqhtbxlgzysfbekexwku.supabase.co`
- **Anonymous Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxaHRieGxnenlzZmJla2V4d2t1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjY4NzEwOTgsImV4cCI6MjA0MjQ0NzA5OH0.sb_publishable_6sdMa51JJEd5E68_5eg2dA_yig9a6_i`

Create `.env.example` file:

```env
# Supabase Configuration (Same project as categ-module)
NEXT_PUBLIC_SUPABASE_URL=https://hqhtbxlgzysfbekexwku.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxaHRieGxnenlzZmJla2V4d2t1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjY4NzEwOTgsImV4cCI6MjA0MjQ0NzA5OH0.sb_publishable_6sdMa51JJEd5E68_5eg2dA_yig9a6_i

# Optional Configuration
NEXT_PUBLIC_AUTH_REDIRECT_URL=/dashboard
NEXT_PUBLIC_ENABLE_ORGANIZATIONS=false
```

### Step 2.2: Database Schema Extensions

**IMPORTANT**: The auth module extends the existing database schema from categ-module. It does NOT replace or duplicate tables.

Create `database/schema-extensions.sql`:

```sql
-- Authentication Module Database Extensions
-- This script extends the EXISTING categ-module database
-- Run this in Supabase SQL Editor AFTER the main categ-module setup-database.sql

-- Enhanced user_profiles table for authentication (extending existing table)
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS auth_provider TEXT DEFAULT 'email';
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS email_confirmed BOOLEAN DEFAULT false;
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS avatar_url TEXT;
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS timezone TEXT DEFAULT 'UTC';
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS locale TEXT DEFAULT 'en';
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS terms_accepted_at TIMESTAMPTZ;
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS privacy_accepted_at TIMESTAMPTZ;
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS last_sign_in_at TIMESTAMPTZ;

-- Create organizations table (new table for multi-tenant support)
CREATE TABLE IF NOT EXISTS organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    logo_url TEXT,
    website TEXT,
    plan TEXT CHECK (plan IN ('free', 'pro', 'enterprise')) DEFAULT 'free',
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    created_by UUID REFERENCES user_profiles(id)
);

CREATE TABLE IF NOT EXISTS organization_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    role TEXT CHECK (role IN ('owner', 'admin', 'member', 'viewer')) DEFAULT 'member',
    invited_by UUID REFERENCES user_profiles(id),
    invited_at TIMESTAMPTZ DEFAULT NOW(),
    joined_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    UNIQUE(organization_id, user_id)
);

-- Create trigger to sync Supabase auth.users with user_profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, email_confirmed, auth_provider, created_at, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.email_confirmed_at IS NOT NULL,
    COALESCE(NEW.raw_app_meta_data->>'provider', 'email'),
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    email_confirmed = EXCLUDED.email_confirmed,
    auth_provider = EXCLUDED.auth_provider,
    updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger the function every time a user is created/updated in Supabase Auth
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Enhanced RLS policies for auth integration
DROP POLICY IF EXISTS "Users can view their own profile via auth" ON user_profiles;
CREATE POLICY "Users can view their own profile via auth" ON user_profiles
    FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile via auth" ON user_profiles;
CREATE POLICY "Users can update their own profile via auth" ON user_profiles
    FOR UPDATE USING (auth.uid() = id);

-- Organization policies
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view their organizations" ON organizations
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM organization_members om
            WHERE om.organization_id = id
            AND om.user_id = auth.uid()
            AND om.is_active = true
        )
    );

CREATE POLICY "Users can view their organization memberships" ON organization_members
    FOR SELECT USING (user_id = auth.uid());

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_profiles_auth_provider ON user_profiles(auth_provider);
CREATE INDEX IF NOT EXISTS idx_user_profiles_email_confirmed ON user_profiles(email_confirmed);
CREATE INDEX IF NOT EXISTS idx_organizations_created_by ON organizations(created_by);
CREATE INDEX IF NOT EXISTS idx_organization_members_user_id ON organization_members(user_id);
CREATE INDEX IF NOT EXISTS idx_organization_members_org_id ON organization_members(organization_id);

-- Success message
SELECT 'Auth module database extensions installed successfully!' as result;
```

Create `database/setup-instructions.md`:

```markdown
# Database Setup Instructions

## Prerequisites

1. The categ-module database must already be set up
2. You must have access to the Supabase dashboard for project: https://hqhtbxlgzysfbekexwku.supabase.co

## Setup Process

### Step 1: Verify Existing Schema
1. Go to Supabase Dashboard → SQL Editor
2. Run this query to verify existing tables:
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('user_profiles', 'documents', 'workflow_sessions', 'categories');
```

### Step 2: Run Auth Extensions
1. Copy the contents of `database/schema-extensions.sql`
2. Paste into Supabase SQL Editor
3. Click "Run" to execute
4. Verify success message appears

### Step 3: Test Integration
1. Verify trigger works by checking auth.users table exists
2. Test that user_profiles has new auth columns
3. Confirm organizations tables are created

## Troubleshooting

- If user_profiles doesn't exist, run categ-module setup-database.sql first
- If triggers fail, check that auth.users table is accessible
- All foreign key relationships should work seamlessly
```

---

## PHASE 3: CORE AUTHENTICATION IMPLEMENTATION

### Step 3.1: Supabase Client Setup

Create `src/services/supabaseClient.ts`:

```typescript
import { createClient, SupabaseClient } from '@supabase/supabase-js'

let supabase: SupabaseClient | null = null

export const createSupabaseClient = (
  supabaseUrl: string,
  supabaseKey: string
): SupabaseClient => {
  if (!supabase) {
    supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      }
    })
  }
  return supabase
}

export const getSupabaseClient = (): SupabaseClient => {
  if (!supabase) {
    throw new Error('Supabase client not initialized. Please call createSupabaseClient first.')
  }
  return supabase
}
```

### Step 3.2: Type Definitions

Create `src/types/auth.ts`:

```typescript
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
  user?: User
  session?: Session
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
```

### Step 3.3: Authentication Service

Create `src/services/authService.ts`:

```typescript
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
        user: data.user,
        session: data.session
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
```

### Step 3.4: Authentication Context Provider

Create `src/components/AuthProvider.tsx`:

```typescript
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
```

### Step 3.5: Basic Hook Implementation

Create `src/hooks/useAuth.ts`:

```typescript
export { useAuth } from '../components/AuthProvider'
```

### Step 3.6: Basic Export File

Create `src/index.ts`:

```typescript
// Core Components
export { AuthProvider } from './components/AuthProvider'

// Hooks  
export { useAuth } from './hooks/useAuth'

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
```

---

## PHASE 4: BASIC TESTING SETUP

### Step 4.1: Jest Configuration

Create `tests/jest.config.js`:

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testMatch: [
    '<rootDir>/tests/**/*.test.(ts|tsx)',
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
  ],
}
```

### Step 4.2: Test Setup

Create `tests/setup.ts`:

```typescript
import '@testing-library/jest-dom'

// Mock Supabase
jest.mock('@supabase/supabase-js', () => ({
  createClient: jest.fn(() => ({
    auth: {
      signUp: jest.fn(),
      signInWithPassword: jest.fn(),
      signOut: jest.fn(),
      getSession: jest.fn(),
      getUser: jest.fn(),
      onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() } } })),
    },
    from: jest.fn(() => ({
      select: jest.fn().mockReturnThis(),
      eq: jest.fn().mockReturnThis(),
      single: jest.fn(),
    })),
  })),
}))
```

### Step 4.3: Basic Service Test

Create `tests/services/authService.test.ts`:

```typescript
import { authService } from '../../src/services/authService'

describe('AuthService', () => {
  test('should be defined', () => {
    expect(authService).toBeDefined()
  })

  test('should have required methods', () => {
    expect(authService.signUp).toBeDefined()
    expect(authService.signIn).toBeDefined()
    expect(authService.signOut).toBeDefined()
    expect(authService.getCurrentUser).toBeDefined()
  })
})
```

---

## VALIDATION REQUIREMENTS FOR PART A

### ✅ Success Criteria:

1. **Project builds successfully**: `npm run build` completes without errors
2. **Type checking passes**: `npm run type-check` passes
3. **Basic tests run**: `npm test` executes without failures
4. **Supabase client initializes**: Can connect to provided Supabase project
5. **AuthProvider renders**: Basic context provider works without crashes
6. **Database script ready**: schema-extensions.sql is ready to run in Supabase

### 🔧 Validation Commands:

```bash
# Install dependencies
npm install

# Type check
npm run type-check

# Build
npm run build

# Test
npm test

# Check structure
ls -la src/
ls -la src/components/
ls -la src/services/
ls -la src/types/
```

### 📋 Deliverables Checklist:

- [ ] Complete project structure created
- [ ] package.json, tsconfig.json configured correctly
- [ ] Database extensions script created
- [ ] All TypeScript files compile without errors
- [ ] AuthProvider component implemented
- [ ] Authentication service implemented
- [ ] Type definitions complete
- [ ] Basic testing setup working
- [ ] Supabase client configuration working

---

## PREPARATION FOR PART B

Once Part A is complete and validated, Part B will add:

1. **UI Components**: SignInForm, SignUpForm, ProtectedRoute, LoadingSpinner
2. **Advanced Hooks**: useAuthGuard, useProfile 
3. **Complete Documentation**: Integration guides, API reference
4. **Complete Testing**: Component tests, integration tests
5. **Final Package Setup**: Complete export configuration

**Part A Status**: Foundation complete, ready for UI layer implementation.

---

**IMPLEMENTATION AGENT**: Complete Part A according to these specifications. Focus on creating a solid foundation that compiles, tests, and provides the core authentication functionality. Part B will build upon this foundation to create the complete user-facing package.
