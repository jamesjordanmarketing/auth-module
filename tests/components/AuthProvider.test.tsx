import { render, screen } from '@testing-library/react'
import { AuthProvider } from '../../src/components/AuthProvider'

const mockSupabaseUrl = 'https://test.supabase.co'
const mockSupabaseKey = 'test-key'

describe('AuthProvider', () => {
  test('renders children when provided', () => {
    render(
      <AuthProvider supabaseUrl={mockSupabaseUrl} supabaseKey={mockSupabaseKey}>
        <div>Test Content</div>
      </AuthProvider>
    )

    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  test('initializes without crashing', () => {
    expect(() => {
      render(
        <AuthProvider supabaseUrl={mockSupabaseUrl} supabaseKey={mockSupabaseKey}>
          <div>Test</div>
        </AuthProvider>
      )
    }).not.toThrow()
  })
})
