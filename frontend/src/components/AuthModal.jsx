import { useEffect, useState } from 'react'

const API_HOST = `${window.location.protocol}//${window.location.hostname}:8000`
const API_URL = `${API_HOST}/api/auth`

function AuthModal({ open, onClose, onAuthenticated }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [verificationEmail, setVerificationEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [verificationMessage, setVerificationMessage] = useState('')

  useEffect(() => {
    if (!open) setError('')
  }, [open])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (mode === 'register' && form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/${mode === 'login' ? 'login' : 'register'}/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()

      if (!response.ok) {
        if (data.verificationRequired) {
          setVerificationEmail(data.email)
          setMode('verify')
        }
        throw new Error(data.message || 'Unable to continue.')
      }

      if (data.verificationRequired) {
        setVerificationEmail(data.email)
        setMode('verify')
        setVerificationMessage('Enter the 6-digit code sent to your email.')
        setLoading(false)
        return
      }

      localStorage.setItem('aahara-token', data.token)
      localStorage.setItem('aahara-user', JSON.stringify(data.user))
      onAuthenticated(data.user)
      onClose()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  async function verifyEmail(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/verify-email/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: verificationEmail, otp }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Verification failed.')

      localStorage.setItem('aahara-token', data.token)
      localStorage.setItem('aahara-user', JSON.stringify(data.user))
      onAuthenticated(data.user)
      onClose()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  async function resendCode() {
    setError('')
    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/resend-verification/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: verificationEmail }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to resend code.')
      setVerificationMessage(data.message)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <button type="button" aria-label="Close authentication" onClick={onClose} className="absolute inset-0 bg-[#1F1012]/75 backdrop-blur-sm" />
      <div className="relative w-full max-w-[470px] bg-[#FFF9EF] text-[#2B1719] shadow-2xl">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-5 top-5 z-10 text-xl">×</button>

        <div className="border-b border-[#2B1719]/10 px-7 py-6 sm:px-9">
          <p className="text-[8px] font-bold uppercase tracking-[0.24em] text-[#A84E38]">Aahara account</p>
          <h2 className="mt-2 font-serif text-4xl">
            {mode === 'verify' ? 'Verify your email.' : mode === 'login' ? 'Welcome back.' : 'Join our table.'}
          </h2>
        </div>

        {mode === 'verify' ? (
          <form onSubmit={verifyEmail} className="px-7 py-7 sm:px-9">
            <p className="text-xs leading-6 text-[#685E55]">
              {verificationMessage || 'Enter the 6-digit code sent to your email.'}<br />
              <span className="font-bold text-[#2B1719]">{verificationEmail}</span>
            </p>
            <label className="mt-6 block">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#685E55]">Verification code</span>
              <input
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                pattern="[0-9]{6}"
                maxLength="6"
                placeholder="000000"
                className="mt-3 h-16 w-full border border-[#2B1719]/20 px-4 text-center font-serif text-3xl tracking-[0.35em] outline-none focus:border-[#C94C35]"
              />
            </label>
            {error && <p className="mt-4 border-l-2 border-[#C94C35] pl-3 text-xs text-[#A84E38]" role="alert">{error}</p>}
            <button type="submit" disabled={loading} className="mt-6 h-14 w-full bg-[#C94C35] text-[10px] font-bold uppercase tracking-[0.18em] text-white disabled:opacity-60">
              {loading ? 'Verifying…' : 'Verify email'}
            </button>
            <div className="mt-5 flex items-center justify-between text-xs">
              <button type="button" onClick={() => { setMode('login'); setOtp(''); setError(''); setVerificationMessage('') }} className="font-bold text-[#685E55]">← Back to sign in</button>
              <button type="button" onClick={resendCode} disabled={loading} className="font-bold text-[#C94C35]">Resend code</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="px-7 py-7 sm:px-9">
            {mode === 'register' && (
              <label className="mb-4 block">
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#685E55]">Name</span>
                <input name="name" value={form.name} onChange={updateField} required minLength="2" placeholder="Your name" className="mt-2 h-12 w-full border-b border-[#2B1719]/20 bg-transparent text-sm outline-none focus:border-[#C94C35]" />
              </label>
            )}

            <label className="mb-4 block">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#685E55]">Email</span>
              <input name="email" type="email" value={form.email} onChange={updateField} required placeholder="you@example.com" className="mt-2 h-12 w-full border-b border-[#2B1719]/20 bg-transparent text-sm outline-none focus:border-[#C94C35]" />
            </label>

            <label className="mb-5 block">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#685E55]">Password</span>
              <div className="relative">
                <input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={updateField} required minLength="6" placeholder="At least 6 characters" className="mt-2 h-12 w-full border-b border-[#2B1719]/20 bg-transparent text-sm outline-none focus:border-[#C94C35]" />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-6 flex h-8 w-8 items-center justify-center text-[#685E55] transition hover:text-[#C94C35]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]" aria-hidden="true">
                      <path d="M3 3l18 18" />
                      <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                      <path d="M9.9 4.3A10.8 10.8 0 0112 4c5.5 0 9 4.8 9 8a8.2 8.2 0 01-2.1 3.5M6.2 6.2C4.2 7.6 3 9.7 3 12c0 3.2 3.5 8 9 8a9.8 9.8 0 004.1-.9" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]" aria-hidden="true">
                      <path d="M3 12c0-3.2 3.5-8 9-8s9 4.8 9 8-3.5 8-9 8-9-4.8-9-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </label>

            {mode === 'register' && (
              <label className="mb-5 block">
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#685E55]">Confirm Password</span>
                <div className="relative">
                  <input name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} value={form.confirmPassword} onChange={updateField} required={mode === 'register'} minLength="6" placeholder="Repeat your password" className="mt-2 h-12 w-full border-b border-[#2B1719]/20 bg-transparent text-sm outline-none focus:border-[#C94C35]" />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-6 flex h-8 w-8 items-center justify-center text-[#685E55] transition hover:text-[#C94C35]"
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    title={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    {showConfirmPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]" aria-hidden="true">
                        <path d="M3 3l18 18" /><path d="M10.6 10.6a2 2 0 002.8 2.8" /><path d="M9.9 4.3A10.8 10.8 0 0112 4c5.5 0 9 4.8 9 8a8.2 8.2 0 01-2.1 3.5M6.2 6.2C4.2 7.6 3 9.7 3 12c0 3.2 3.5 8 9 8a9.8 9.8 0 004.1-.9" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]" aria-hidden="true">
                        <path d="M3 12c0-3.2 3.5-8 9-8s9 4.8 9 8-3.5 8-9 8-9-4.8-9-8z" /><circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </label>
            )}

            {error && <p className="mb-4 border-l-2 border-[#C94C35] pl-3 text-xs text-[#A84E38]" role="alert">{error}</p>}

            <button type="submit" disabled={loading} className="h-14 w-full bg-[#C94C35] text-[10px] font-bold uppercase tracking-[0.18em] text-white disabled:opacity-60">
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>

            <p className="mt-5 text-center text-xs text-[#685E55]">
              {mode === 'login' ? 'New to Aahara?' : 'Already have an account?'}{' '}
              <button type="button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }} className="font-bold text-[#C94C35]">
                {mode === 'login' ? 'Create account' : 'Sign in'}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

export default AuthModal
