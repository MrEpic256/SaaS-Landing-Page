import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Lock, User, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return emailRegex.test(email)
}

const validatePassword = (password: string): { valid: boolean; errors: string[]; strength: number } => {
  const errors: string[] = []
  let strength = 0
  
  if (password.length >= 8) strength += 1
  else errors.push('Min 8 characters')
  
  if (/[A-Z]/.test(password)) strength += 1
  else errors.push('1 uppercase letter')
  
  if (/[a-z]/.test(password)) strength += 1
  else errors.push('1 lowercase letter')
  
  if (/[0-9]/.test(password)) strength += 1
  else errors.push('1 number')
  
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 1
  else errors.push('1 special character')
  
  return { valid: errors.length === 0, errors, strength }
}

const MAX_LOGIN_ATTEMPTS = 5
const LOCKOUT_DURATION = 5 * 60 * 1000 // 5 minutes

const AuthModal = () => {
  const { showAuthModal, setShowAuthModal, authMode, setAuthMode, login, register } = useAuth()
  const { theme } = useTheme()
  const { t } = useLanguage()
  
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordStrength, setPasswordStrength] = useState({ valid: false, errors: [] as string[], strength: 0 })
  const [loginAttempts, setLoginAttempts] = useState(0)
  const [lockoutUntil, setLockoutUntil] = useState<number | null>(null)
  const [lockoutRemaining, setLockoutRemaining] = useState(0)

  useEffect(() => {
    if (lockoutUntil) {
      const interval = setInterval(() => {
        const remaining = Math.max(0, lockoutUntil - Date.now())
        setLockoutRemaining(Math.ceil(remaining / 1000))
        if (remaining <= 0) {
          setLockoutUntil(null)
          setLoginAttempts(0)
        }
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [lockoutUntil])

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (value && !validateEmail(value)) {
      setEmailError('Invalid email format')
    } else {
      setEmailError('')
    }
  }

  const handlePasswordChange = (value: string) => {
    setPassword(value)
    if (authMode === 'register') {
      setPasswordStrength(validatePassword(value))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Check lockout
    if (lockoutUntil && Date.now() < lockoutUntil) {
      setError(`Too many attempts. Try again in ${lockoutRemaining}s`)
      return
    }

    // Validate email
    if (!validateEmail(email)) {
      setError('Please enter a valid email address')
      return
    }

    // Validate password strength for registration
    if (authMode === 'register') {
      const pwdValidation = validatePassword(password)
      if (!pwdValidation.valid) {
        setError('Password does not meet requirements')
        return
      }
    }

    setLoading(true)

    try {
      if (authMode === 'register') {
        if (password !== confirmPassword) {
          setError(t.auth.passwordMismatch)
          setLoading(false)
          return
        }
        const success = await register(name, email, password)
        if (!success) {
          setError(t.auth.registerError)
        }
      } else {
        const success = await login(email, password)
        if (!success) {
          // Rate limiting for failed logins
          const newAttempts = loginAttempts + 1
          setLoginAttempts(newAttempts)
          
          if (newAttempts >= MAX_LOGIN_ATTEMPTS) {
            setLockoutUntil(Date.now() + LOCKOUT_DURATION)
            setError(`Too many failed attempts. Account locked for 5 minutes.`)
          } else {
            setError(`${t.auth.loginError} (${MAX_LOGIN_ATTEMPTS - newAttempts} attempts remaining)`)
          }
        } else {
          setLoginAttempts(0)
        }
      }
    } catch {
      setError(t.auth.genericError)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setName('')
    setEmail('')
    setPassword('')
    setConfirmPassword('')
    setError('')
    setEmailError('')
    setPasswordStrength({ valid: false, errors: [], strength: 0 })
  }

  const switchMode = (mode: 'login' | 'register') => {
    setAuthMode(mode)
    resetForm()
  }

  if (!showAuthModal) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={() => setShowAuthModal(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-md p-8 rounded-3xl shadow-2xl ${
            theme === 'dark' ? 'bg-dark-light border border-white/10' : 'bg-white border border-slate-200'
          }`}
        >
          <button
            onClick={() => setShowAuthModal(false)}
            className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
              theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-slate-100'
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-8">
            <h2 className={`text-2xl font-bold mb-2 ${theme === 'light' ? 'text-dark' : ''}`}>
              {authMode === 'login' ? t.auth.loginTitle : t.auth.registerTitle}
            </h2>
            <p className={theme === 'dark' ? 'text-light/60' : 'text-dark/60'}>
              {authMode === 'login' ? t.auth.loginSubtitle : t.auth.registerSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {authMode === 'register' && (
              <div className="relative">
                <User className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.auth.namePlaceholder}
                  required
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-colors focus:outline-none focus:border-primary ${
                    theme === 'dark'
                      ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40'
                      : 'bg-slate-50 border-slate-200 text-dark placeholder:text-dark/40'
                  }`}
                />
              </div>
            )}

            <div className="relative">
              <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`} />
              <input
                type="email"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                required
                className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-colors focus:outline-none focus:border-primary ${
                  emailError ? 'border-red-500' : ''} ${
                  theme === 'dark'
                    ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40'
                    : 'bg-slate-50 border-slate-200 text-dark placeholder:text-dark/40'
                }`}
              />
              {emailError && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />{emailError}
                </p>
              )}
            </div>

            <div className="relative">
              <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                placeholder={t.auth.passwordPlaceholder}
                required
                minLength={8}
                className={`w-full pl-12 pr-12 py-3 rounded-xl border transition-colors focus:outline-none focus:border-primary ${
                  theme === 'dark'
                    ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40'
                    : 'bg-slate-50 border-slate-200 text-dark placeholder:text-dark/40'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute right-4 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'text-light/40 hover:text-light' : 'text-dark/40 hover:text-dark'}`}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {authMode === 'register' && password && (
              <div className="space-y-2">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        passwordStrength.strength >= level
                          ? level <= 2 ? 'bg-red-500' : level <= 3 ? 'bg-yellow-500' : 'bg-green-500'
                          : theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-1">
                  {passwordStrength.errors.map((err, i) => (
                    <span key={i} className="text-xs text-red-400 flex items-center gap-0.5">
                      <AlertCircle className="w-3 h-3" />{err}
                    </span>
                  ))}
                  {passwordStrength.valid && (
                    <span className="text-xs text-green-500 flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3" />Strong password
                    </span>
                  )}
                </div>
              </div>
            )}

            {authMode === 'register' && (
              <div className="relative">
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={t.auth.confirmPasswordPlaceholder}
                  required
                  minLength={6}
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-colors focus:outline-none focus:border-primary ${
                    theme === 'dark'
                      ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40'
                      : 'bg-slate-50 border-slate-200 text-dark placeholder:text-dark/40'
                  }`}
                />
              </div>
            )}

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                authMode === 'login' ? t.auth.loginButton : t.auth.registerButton
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className={theme === 'dark' ? 'text-light/60' : 'text-dark/60'}>
              {authMode === 'login' ? t.auth.noAccount : t.auth.hasAccount}{' '}
              <button
                onClick={() => switchMode(authMode === 'login' ? 'register' : 'login')}
                className="text-primary font-semibold hover:underline"
              >
                {authMode === 'login' ? t.auth.registerLink : t.auth.loginLink}
              </button>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default AuthModal
