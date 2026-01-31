import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import ProductShowcase from './components/ProductShowcase'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Stats from './components/Stats'
import CTA from './components/CTA'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import Dashboard from './components/Dashboard'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import { AuthProvider } from './context/AuthContext'

function AppContent() {
  const { theme } = useTheme()
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-dark text-light' : 'bg-slate-50 text-dark'}`}>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <HowItWorks />
        <ProductShowcase />
        <Pricing />
        <Testimonials />
        <Stats />
        <CTA />
      </main>
      <Footer />
      <AuthModal />
      <Dashboard />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
