export const RECOVERY_COOKIE = 'ey-password-recovery'
export const RECOVERY_PATH = '/reset-password'
export const MIN_NEW_PASSWORD_LENGTH = 8

export function isAuthPage(path: string | null) {
  return path === '/login' || path === '/signup' || path === '/forgot-password' || path === RECOVERY_PATH
}

export function passwordError(password: string, confirmation: string): string | null {
  if (password.length < MIN_NEW_PASSWORD_LENGTH) return 'Use at least 8 characters.'
  if (password !== confirmation) return 'Passwords do not match.'
  return null
}

// Do not disclose whether an email address is registered.
export function recoveryNotice(code?: string, status?: number): string | null {
  if (code === 'user_not_found' || code === 'email_not_confirmed') return null
  if (status === 429 || code === 'over_email_send_rate_limit') return 'Please wait a few minutes before requesting another link.'
  return 'Could not request a reset right now. Please try again later.'
}
