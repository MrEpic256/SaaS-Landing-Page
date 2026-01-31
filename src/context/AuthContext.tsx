import { createContext, useContext, useState, ReactNode, useEffect, useCallback, useRef } from 'react'

const SESSION_TIMEOUT = 30 * 60 * 1000 // 30 minutes of inactivity

interface Subscription {
  plan: string
  price: number
  period: string
  features: string[]
  storage: number
  storageUsed: number
  apiKey: string
  purchasedAt: string
}

interface User {
  id: string
  email: string
  name: string
  subscription?: Subscription
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  showAuthModal: boolean
  setShowAuthModal: (show: boolean) => void
  authMode: 'login' | 'register'
  setAuthMode: (mode: 'login' | 'register') => void
  purchasePlan: (planName: string, price: number, period: string, features: string[]) => void
  showDashboard: boolean
  setShowDashboard: (show: boolean) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const generateApiKey = () => {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return 'nxai_' + Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [showDashboard, setShowDashboard] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleLogout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('nexusai_user')
    setShowDashboard(false)
  }, [])

  // Session timeout - auto logout after inactivity
  useEffect(() => {
    if (!user) return

    const resetTimer = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => {
        handleLogout()
        alert('Session expired due to inactivity. Please log in again.')
      }, SESSION_TIMEOUT)
    }

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart']
    events.forEach(event => window.addEventListener(event, resetTimer))
    
    resetTimer() // Start the timer

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      events.forEach(event => window.removeEventListener(event, resetTimer))
    }
  }, [user, handleLogout])

  useEffect(() => {
    const savedUser = localStorage.getItem('nexusai_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // For demo purposes, accept any valid email/password
    if (email && password.length >= 6) {
      const newUser = {
        id: crypto.randomUUID(),
        email,
        name: email.split('@')[0],
      }
      setUser(newUser)
      localStorage.setItem('nexusai_user', JSON.stringify(newUser))
      setShowAuthModal(false)
      return true
    }
    return false
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (name && email && password.length >= 6) {
      const newUser = {
        id: crypto.randomUUID(),
        email,
        name,
      }
      setUser(newUser)
      localStorage.setItem('nexusai_user', JSON.stringify(newUser))
      setShowAuthModal(false)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('nexusai_user')
    setShowDashboard(false)
  }

  const purchasePlan = (planName: string, price: number, period: string, features: string[]) => {
    if (!user) return
    
    const storageMap: { [key: string]: number } = {
      'Starter': 10,
      'Professional': 100,
      'Enterprise': 1000,
      'Початковий': 10,
      'Професійний': 100,
      'Корпоративний': 1000,
      'Starter-Paket': 10,
      'Profi': 100,
      'Unternehmen': 1000,
    }

    const subscription: Subscription = {
      plan: planName,
      price,
      period,
      features,
      storage: storageMap[planName] || 10,
      storageUsed: Math.floor(Math.random() * 3),
      apiKey: generateApiKey(),
      purchasedAt: new Date().toISOString(),
    }

    const updatedUser = { ...user, subscription }
    setUser(updatedUser)
    localStorage.setItem('nexusai_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      showAuthModal,
      setShowAuthModal,
      authMode,
      setAuthMode,
      purchasePlan,
      showDashboard,
      setShowDashboard,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
