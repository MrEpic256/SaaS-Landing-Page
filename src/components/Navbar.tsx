import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, Globe, LogOut, User, LayoutDashboard } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { Language } from '../i18n/translations'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const { isAuthenticated, user, logout, setShowAuthModal, setAuthMode, setShowDashboard } = useAuth()

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: t.nav.features, href: '#features' },
    { name: t.nav.pricing, href: '#pricing' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.contact, href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <motion.a
            href="#"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {/* Atom icon - AI/Tech symbol */}
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <ellipse cx="12" cy="12" rx="9" ry="4" />
                <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)" />
              </svg>
            </div>
            <span className="text-xl font-bold gradient-text">NexusAI</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-light/70 hover:text-light transition-colors relative group"
                whileHover={{ y: -2 }}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/10'} transition-colors flex items-center gap-2`}
                aria-label="Select language"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm">{languages.find(l => l.code === language)?.flag}</span>
              </motion.button>
              
              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`absolute right-0 mt-2 py-2 w-40 rounded-xl ${theme === 'dark' ? 'bg-dark-light/95 border-white/10' : 'bg-white/95 border-black/10'} border backdrop-blur-lg shadow-xl`}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code)
                          setIsLangMenuOpen(false)
                        }}
                        className={`w-full px-4 py-2 text-left flex items-center gap-3 ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'} transition-colors ${language === lang.code ? 'text-primary' : ''}`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/10'} transition-colors`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                {user?.subscription && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowDashboard(true)}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-white text-sm font-medium flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    {t.dashboard.title}
                  </motion.button>
                )}
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5'}`}>
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">{user?.name}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={logout}
                  className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/10'} transition-colors`}
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </motion.button>
              </div>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setAuthMode('login')
                    setShowAuthModal(true)
                  }}
                  className={`px-4 py-2 ${theme === 'dark' ? 'text-light/80 hover:text-light' : 'text-dark/80 hover:text-dark'} transition-colors`}
                >
                  {t.nav.signIn}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setAuthMode('register')
                    setShowAuthModal(true)
                  }}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-medium glow-button"
                >
                  {t.nav.startTrial}
                </motion.button>
              </>
            )}
          </div>

          <button
            className="md:hidden text-light p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mt-2 mx-4 rounded-2xl overflow-hidden"
          >
            <div className="p-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`block py-2 transition-colors ${theme === 'dark' ? 'text-light/70 hover:text-light' : 'text-dark/70 hover:text-dark'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              
              <div className="flex items-center gap-4 py-2">
                <button
                  onClick={toggleTheme}
                  className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-white/10' : 'bg-black/10'}`}
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <div className="flex gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`text-lg ${language === lang.code ? 'opacity-100' : 'opacity-50'}`}
                    >
                      {lang.flag}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`pt-4 border-t ${theme === 'dark' ? 'border-white/10' : 'border-black/10'} space-y-3`}>
                {isAuthenticated ? (
                  <>
                    <div className={`flex items-center justify-center gap-2 py-2 ${theme === 'dark' ? 'text-light' : 'text-dark'}`}>
                      <User className="w-4 h-4" />
                      <span className="font-medium">{user?.name}</span>
                    </div>
                    <button
                      onClick={() => {
                        logout()
                        setIsMobileMenuOpen(false)
                      }}
                      className={`w-full py-2 flex items-center justify-center gap-2 ${theme === 'dark' ? 'text-light/80 hover:text-light' : 'text-dark/80 hover:text-dark'}`}
                    >
                      <LogOut className="w-4 h-4" />
                      {t.auth.logout}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setAuthMode('login')
                        setShowAuthModal(true)
                        setIsMobileMenuOpen(false)
                      }}
                      className={`w-full py-2 transition-colors ${theme === 'dark' ? 'text-light/80 hover:text-light' : 'text-dark/80 hover:text-dark'}`}
                    >
                      {t.nav.signIn}
                    </button>
                    <button
                      onClick={() => {
                        setAuthMode('register')
                        setShowAuthModal(true)
                        setIsMobileMenuOpen(false)
                      }}
                      className="w-full py-3 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-medium"
                    >
                      {t.nav.startTrial}
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
