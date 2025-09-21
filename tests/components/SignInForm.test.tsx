import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { SignInForm } from '../../src/components/SignInForm'
import { useAuth } from '../../src/hooks/useAuth'

jest.mock('../../src/hooks/useAuth')

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>
const mockSignIn = jest.fn()
const mockSignInWithProvider = jest.fn()
const mockSignInWithMagicLink = jest.fn()

describe('SignInForm', () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue({
      signIn: mockSignIn,
      signInWithProvider: mockSignInWithProvider,
      signInWithMagicLink: mockSignInWithMagicLink
    } as any)
  })

  test('renders sign in form', () => {
    render(<SignInForm />)
    
    expect(screen.getByText('Sign In')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument()
  })

  test('shows OAuth buttons when enabled', () => {
    render(<SignInForm showOAuth={true} />)
    
    expect(screen.getByText('Sign in with Google')).toBeInTheDocument()
    expect(screen.getByText('Sign in with GitHub')).toBeInTheDocument()
  })

  test('shows magic link button when enabled', () => {
    render(<SignInForm showMagicLink={true} />)
    
    expect(screen.getByText('Send Magic Link')).toBeInTheDocument()
  })

  test('handles successful email sign in', async () => {
    const mockOnSuccess = jest.fn()
    mockSignIn.mockResolvedValue({ success: true })
    
    render(<SignInForm onSuccess={mockOnSuccess} />)
    
    fireEvent.change(screen.getByLabelText('Email'), { 
      target: { value: 'test@example.com' } 
    })
    fireEvent.change(screen.getByLabelText('Password'), { 
      target: { value: 'password123' } 
    })
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))

    await waitFor(() => {
      expect(mockSignIn).toHaveBeenCalledWith('test@example.com', 'password123')
      expect(mockOnSuccess).toHaveBeenCalled()
    })
  })

  test('displays error on failed sign in', async () => {
    mockSignIn.mockResolvedValue({ 
      success: false, 
      error: { message: 'Invalid credentials' } 
    })
    
    render(<SignInForm />)
    
    fireEvent.change(screen.getByLabelText('Email'), { 
      target: { value: 'test@example.com' } 
    })
    fireEvent.change(screen.getByLabelText('Password'), { 
      target: { value: 'wrongpassword' } 
    })
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument()
    })
  })
})
