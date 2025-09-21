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
