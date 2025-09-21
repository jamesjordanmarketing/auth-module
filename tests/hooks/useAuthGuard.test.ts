import { renderHook } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import { useAuthGuard } from '../../src/hooks/useAuthGuard'
import { useAuth } from '../../src/hooks/useAuth'

jest.mock('next/navigation')
jest.mock('../../src/hooks/useAuth')

const mockPush = jest.fn()
const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>
const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>

describe('useAuthGuard', () => {
  beforeEach(() => {
    mockUseRouter.mockReturnValue({
      push: mockPush
    } as any)
  })

  test('redirects to signin when not authenticated', () => {
    mockUseAuth.mockReturnValue({
      isLoading: false,
      isAuthenticated: false
    } as any)

    renderHook(() => useAuthGuard())

    expect(mockPush).toHaveBeenCalledWith('/signin')
  })

  test('does not redirect when authenticated', () => {
    mockUseAuth.mockReturnValue({
      isLoading: false,
      isAuthenticated: true,
      profile: { role: 'user' },
      isEmailConfirmed: true
    } as any)

    renderHook(() => useAuthGuard())

    expect(mockPush).not.toHaveBeenCalled()
  })

  test('redirects to custom redirect path', () => {
    mockUseAuth.mockReturnValue({
      isLoading: false,
      isAuthenticated: false
    } as any)

    renderHook(() => useAuthGuard({ redirectTo: '/login' }))

    expect(mockPush).toHaveBeenCalledWith('/login')
  })

  test('checks required roles', () => {
    mockUseAuth.mockReturnValue({
      isLoading: false,
      isAuthenticated: true,
      profile: { role: 'user' },
      isEmailConfirmed: true
    } as any)

    const { result } = renderHook(() => useAuthGuard({ requiredRoles: ['admin'] }))

    expect(result.current.hasRequiredRole).toBe(false)
    expect(mockPush).toHaveBeenCalledWith('/unauthorized')
  })

  test('allows access with correct role', () => {
    mockUseAuth.mockReturnValue({
      isLoading: false,
      isAuthenticated: true,
      profile: { role: 'admin' },
      isEmailConfirmed: true
    } as any)

    const { result } = renderHook(() => useAuthGuard({ requiredRoles: ['admin'] }))

    expect(result.current.hasRequiredRole).toBe(true)
    expect(mockPush).not.toHaveBeenCalled()
  })
})
