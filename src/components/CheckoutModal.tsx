import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CreditCard, Lock, Check, Loader2, AlertTriangle } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  plan: {
    name: string
    price: number | null
    period: string
  } | null
  isYearly: boolean
}

// Test card numbers - only available in development mode
const TEST_CARDS = import.meta.env.DEV ? [
  '5555555555554444', // Mastercard
  '4111111111111111', // Visa Consumer
  '4166676667666746', // Visa Classic
  '3700000000000002', // Amex
  '6011601160116611', // Discover
  '5454545454545454', // Mastercard 3DS
  '4917610000000000', // Visa 3DS
] : []

const IS_DEV_MODE = import.meta.env.DEV

const CheckoutModal = ({ isOpen, onClose, plan, isYearly, planFeatures }: CheckoutModalProps & { planFeatures?: string[] }) => {
  const { theme } = useTheme()
  const { t } = useLanguage()
  const { purchasePlan, setShowDashboard } = useAuth()
  
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [nameOnCard, setNameOnCard] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [cardType, setCardType] = useState<string | null>(null)

  const detectCardType = (number: string) => {
    const cleaned = number.replace(/\s/g, '')
    if (cleaned.startsWith('4')) return 'Visa'
    if (cleaned.startsWith('5') || cleaned.startsWith('2')) return 'Mastercard'
    if (cleaned.startsWith('37') || cleaned.startsWith('34')) return 'Amex'
    if (cleaned.startsWith('6011') || cleaned.startsWith('6445')) return 'Discover'
    if (cleaned.startsWith('35')) return 'JCB'
    return null
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(' ') : value
  }

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Process the purchase and save subscription
    if (plan && plan.price !== null) {
      purchasePlan(plan.name, plan.price, plan.period, planFeatures || [])
    }
    
    setLoading(false)
    setSuccess(true)
  }

  const handleOpenDashboard = () => {
    handleClose()
    setShowDashboard(true)
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    setCardNumber(formatted)
    setCardType(detectCardType(formatted))
  }

  const isTestCard = () => {
    const cleaned = cardNumber.replace(/\s/g, '')
    return TEST_CARDS.includes(cleaned)
  }

  const handleClose = () => {
    setCardNumber('')
    setExpiryDate('')
    setCvv('')
    setNameOnCard('')
    setSuccess(false)
    setCardType(null)
    onClose()
  }

  if (!isOpen || !plan) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-lg p-8 rounded-3xl shadow-2xl ${
            theme === 'dark' ? 'bg-dark-light border border-white/10' : 'bg-white border border-slate-200'
          }`}
        >
          <button
            onClick={handleClose}
            className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
              theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-slate-100'
            }`}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Test Mode Banner - Only shown in development */}
          {IS_DEV_MODE && (
            <div className="mb-4 p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              <span className="text-yellow-500 text-sm font-medium">Test Mode - Use test cards from documentation</span>
            </div>
          )}

          {success ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h3 className={`text-2xl font-bold mb-2 ${theme === 'light' ? 'text-dark' : ''}`}>
                {t.checkout.success}
              </h3>
              <p className={`mb-6 ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
                {t.checkout.successMessage}
              </p>
              {isTestCard() && (
                <p className="mb-4 text-sm text-yellow-500">✓ Test payment processed successfully</p>
              )}
              <div className="flex gap-3 justify-center">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleOpenDashboard}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold"
                >
                  {t.dashboard.openDashboard}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleClose}
                  className={`px-6 py-3 rounded-xl font-medium ${
                    theme === 'dark' ? 'bg-white/10 text-light' : 'bg-slate-100 text-dark'
                  }`}
                >
                  {t.checkout.close}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="text-center mb-6">
                <h2 className={`text-2xl font-bold mb-2 ${theme === 'light' ? 'text-dark' : ''}`}>
                  {t.checkout.title}
                </h2>
                <p className={theme === 'dark' ? 'text-light/60' : 'text-dark/60'}>
                  {t.checkout.subtitle}
                </p>
              </div>

              <div className={`p-4 rounded-xl mb-6 ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-50'}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className={theme === 'dark' ? 'text-light/60' : 'text-dark/60'}>
                    {t.checkout.selectedPlan}
                  </span>
                  <span className={`font-semibold ${theme === 'light' ? 'text-dark' : ''}`}>
                    {plan.name}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className={theme === 'dark' ? 'text-light/60' : 'text-dark/60'}>
                    {t.checkout.billingCycle}
                  </span>
                  <span className={`font-semibold ${theme === 'light' ? 'text-dark' : ''}`}>
                    {isYearly ? t.checkout.yearly : t.checkout.monthly}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-white/10">
                  <span className={`font-semibold ${theme === 'light' ? 'text-dark' : ''}`}>
                    Total
                  </span>
                  <span className="text-2xl font-bold gradient-text">
                    ${plan.price}{plan.period}
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <CreditCard className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`} />
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder={t.checkout.cardNumber}
                    maxLength={19}
                    required
                    className={`w-full pl-12 pr-20 py-3 rounded-xl border transition-colors focus:outline-none focus:border-primary ${
                      theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40'
                        : 'bg-slate-50 border-slate-200 text-dark placeholder:text-dark/40'
                    }`}
                  />
                  {cardType && (
                    <span className={`absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium px-2 py-1 rounded ${
                      isTestCard() ? 'bg-yellow-500/20 text-yellow-500' : 'bg-primary/20 text-primary'
                    }`}>
                      {cardType} {isTestCard() && '(Test)'}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                    placeholder={t.checkout.expiryDate}
                    maxLength={5}
                    required
                    className={`w-full px-4 py-3 rounded-xl border transition-colors focus:outline-none focus:border-primary ${
                      theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40'
                        : 'bg-slate-50 border-slate-200 text-dark placeholder:text-dark/40'
                    }`}
                  />
                  <input
                    type="text"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder={t.checkout.cvv}
                    maxLength={4}
                    required
                    className={`w-full px-4 py-3 rounded-xl border transition-colors focus:outline-none focus:border-primary ${
                      theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40'
                        : 'bg-slate-50 border-slate-200 text-dark placeholder:text-dark/40'
                    }`}
                  />
                </div>

                <input
                  type="text"
                  value={nameOnCard}
                  onChange={(e) => setNameOnCard(e.target.value)}
                  placeholder={t.checkout.nameOnCard}
                  required
                  className={`w-full px-4 py-3 rounded-xl border transition-colors focus:outline-none focus:border-primary ${
                    theme === 'dark'
                      ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40'
                      : 'bg-slate-50 border-slate-200 text-dark placeholder:text-dark/40'
                  }`}
                />

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {t.checkout.processing}
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      {t.checkout.payButton} - ${plan.price}
                    </>
                  )}
                </motion.button>

                <p className={`text-center text-sm flex items-center justify-center gap-2 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`}>
                  <Lock className="w-4 h-4" />
                  {t.checkout.securePayment}
                </p>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default CheckoutModal
