# BrightHub Authentication Module

A complete, reusable Supabase authentication module for Next.js applications with TypeScript support.

## Features

- 🔐 Complete authentication flow (signup, signin, signout)
- 🛡️ Route protection with role-based access control
- 📱 OAuth providers (Google, GitHub)
- ✨ Magic link authentication
- 👤 Profile management
- 🎨 Pre-built UI components
- 📚 TypeScript support throughout
- 🧪 Comprehensive testing setup
- 📖 Complete documentation

## Quick Start

### Installation

```bash
npm install file:../auth-module
```

### Basic Setup

1. **Environment Variables**

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

2. **Wrap Your App**

```typescript
import { AuthProvider } from '@brighthub/auth-module'

export default function RootLayout({ children }) {
  return (
    <AuthProvider
      supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
      supabaseKey={process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!}
    >
      {children}
    </AuthProvider>
  )
}
```

3. **Use Authentication**

```typescript
import { useAuth, ProtectedRoute } from '@brighthub/auth-module'

function Dashboard() {
  const { user, signOut } = useAuth()
  
  return (
    <ProtectedRoute>
      <h1>Welcome {user?.email}</h1>
      <button onClick={signOut}>Sign Out</button>
    </ProtectedRoute>
  )
}
```

## Documentation

- [Integration Guide](./docs/integration-guide.md)
- [API Reference](./docs/api-reference.md)
- [Categ-Module Integration](./docs/examples/categ-module-integration.md)
- [Basic Integration Example](./docs/examples/basic-integration.md)

## Components

- `AuthProvider` - Authentication context provider
- `ProtectedRoute` - Route protection component
- `SignInForm` - Pre-built signin form
- `SignUpForm` - Pre-built signup form  
- `ProfileForm` - Profile management form
- `LoadingSpinner` - Loading indicator

## Hooks

- `useAuth` - Main authentication hook
- `useAuthGuard` - Route protection hook
- `useProfile` - Profile management hook
- `useSupabase` - Direct Supabase access

## Utilities

- **Validation**: Email, password, phone validation functions
- **Constants**: Auth routes, user roles, providers
- **Error Handling**: Comprehensive error management
- **Storage**: LocalStorage utilities for client-side data

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Test
npm test

# Type check
npm run type-check

# Watch mode
npm run dev
```

## Testing

The module includes comprehensive tests for all components and hooks:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## Architecture

### Core Components
- **AuthProvider**: Context provider managing authentication state
- **UI Components**: Pre-built, styled authentication forms
- **Hooks**: Reusable authentication logic hooks
- **Services**: Supabase integration and auth service layer

### Type Safety
Complete TypeScript support throughout:
- User profile types
- Authentication result types
- Error handling types
- Component prop types

### Error Management
Structured error handling with:
- Custom `AuthError` class
- Error codes for different scenarios
- User-friendly error messages
- Proper error propagation

## Integration Examples

### Basic Next.js App
```typescript
// app/layout.tsx
import { AuthProvider } from '@brighthub/auth-module'

export default function RootLayout({ children }) {
  return (
    <AuthProvider supabaseUrl="..." supabaseKey="...">
      {children}
    </AuthProvider>
  )
}

// app/dashboard/page.tsx  
import { ProtectedRoute, useAuth } from '@brighthub/auth-module'

export default function Dashboard() {
  const { user } = useAuth()
  return (
    <ProtectedRoute>
      <h1>Welcome {user?.email}</h1>
    </ProtectedRoute>
  )
}
```

### With Role-Based Access
```typescript
import { ProtectedRoute } from '@brighthub/auth-module'

export default function AdminPanel() {
  return (
    <ProtectedRoute requiredRoles={['admin']}>
      <AdminDashboard />
    </ProtectedRoute>
  )
}
```

### Custom Authentication Flow
```typescript
import { useAuth } from '@brighthub/auth-module'

export default function CustomAuth() {
  const { signIn, isLoading } = useAuth()
  
  const handleSignIn = async () => {
    const result = await signIn(email, password)
    if (result.success) {
      // Handle success
    } else {
      // Handle error
    }
  }
  
  return <CustomForm onSubmit={handleSignIn} />
}
```

## Production Ready

This module is production-ready and includes:

- ✅ Complete TypeScript definitions
- ✅ Comprehensive error handling
- ✅ Client-side routing protection
- ✅ OAuth provider support
- ✅ Profile management
- ✅ Testing suite
- ✅ Documentation
- ✅ SSR/CSR compatibility
- ✅ Responsive UI components

## License

MIT

---

**Built for BrightHub** - A reusable authentication solution for Next.js applications using Supabase.
