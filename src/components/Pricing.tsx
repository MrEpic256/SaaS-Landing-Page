import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import CheckoutModal from './CheckoutModal'

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: number | null; period: string; features: string[] } | null>(null)
  const { theme } = useTheme()
  const { t } = useLanguage()
  const { isAuthenticated, setShowAuthModal, setAuthMode } = useAuth()

  const handlePlanSelect = (plan: typeof selectedPlan, price: number | null, features: string[]) => {
    if (!isAuthenticated) {
      setAuthMode('register')
      setShowAuthModal(true)
      return
    }
    if (price === null) {
      // Enterprise - contact sales
      window.location.href = '#contact'
      return
    }
    setSelectedPlan({ ...plan!, features })
    setShowCheckout(true)
  }

  const monthlyPrices = [9, 29, null]
  const yearlyPrices = [7, 24, null]
  const popularFlags = [false, true, false]
  
  const plans = t.pricing.plans.map((plan, i) => ({
    name: plan.name,
    description: plan.description,
    monthlyPrice: monthlyPrices[i],
    yearlyPrice: yearlyPrices[i],
    features: plan.features,
    popular: popularFlags[i],
    period: plan.period,
  }))

  return (
    <section id="pricing" className={`py-24 relative overflow-hidden ${theme === 'light' ? 'bg-slate-50' : ''}`}>
      <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-b from-dark via-dark-light/30 to-dark' : 'bg-gradient-to-b from-white via-slate-50 to-white'}`} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${theme === 'light' ? 'text-dark' : ''}`}>
            {t.pricing.title.split(' ').slice(0, -1).join(' ')} <span className="gradient-text">{t.pricing.title.split(' ').slice(-1)}</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto mb-8 ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
            {t.pricing.subtitle}
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isYearly ? (theme === 'dark' ? 'text-light' : 'text-dark') : (theme === 'dark' ? 'text-light/50' : 'text-dark/50')}`}>{t.pricing.monthly}</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-14 h-7 rounded-full transition-colors ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`}
              aria-label="Toggle pricing period"
            >
              <motion.div
                animate={{ x: isYearly ? 28 : 4 }}
                className="absolute top-1 w-5 h-5 rounded-full bg-gradient-to-r from-primary to-accent"
              />
            </button>
            <span className={`text-sm ${isYearly ? (theme === 'dark' ? 'text-light' : 'text-dark') : (theme === 'dark' ? 'text-light/50' : 'text-dark/50')}`}>
              {t.pricing.yearly} <span className="text-green-500">({t.pricing.save})</span>
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative p-6 lg:p-8 ${theme === 'dark' ? 'glass-card' : 'bg-white border border-slate-200 rounded-2xl shadow-lg'} ${
                plan.popular ? 'border-primary/50 scale-105 lg:scale-110' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-medium">
                    <Sparkles className="w-4 h-4" />
                    {t.pricing.popular}
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className={`text-xl font-bold mb-2 ${theme === 'light' ? 'text-dark' : ''}`}>{plan.name}</h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>{plan.description}</p>
              </div>

              <div className="text-center mb-6">
                {plan.monthlyPrice !== null ? (
                  <>
                    <span className={`text-4xl lg:text-5xl font-bold ${theme === 'light' ? 'text-dark' : ''}`}>
                      ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className={theme === 'dark' ? 'text-light/50' : 'text-dark/50'}>{plan.period}</span>
                  </>
                ) : (
                  <span className={`text-3xl lg:text-4xl font-bold ${theme === 'light' ? 'text-dark' : ''}`}>{t.pricing.custom}</span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className={theme === 'dark' ? 'text-light/70' : 'text-dark/70'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handlePlanSelect(
                  { name: plan.name, price: isYearly ? plan.yearlyPrice : plan.monthlyPrice, period: plan.period, features: plan.features },
                  plan.monthlyPrice,
                  plan.features
                )}
                className={`w-full py-3 rounded-full font-medium transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-primary via-secondary to-accent text-white glow-button'
                    : theme === 'dark' ? 'glass hover:bg-white/10 text-light' : 'bg-slate-100 hover:bg-slate-200 text-dark'
                }`}
              >
                {plan.monthlyPrice !== null ? t.pricing.cta : t.pricing.contact}
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`text-center text-sm mt-8 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`}
        >
          {t.pricing.note}
        </motion.p>
      </div>

      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        plan={selectedPlan}
        isYearly={isYearly}
        planFeatures={selectedPlan?.features}
      />
    </section>
  )
}

export default Pricing
