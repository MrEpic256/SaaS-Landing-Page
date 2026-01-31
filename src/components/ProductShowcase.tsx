import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, ListTodo, BarChart3, Settings } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const ProductShowcase = () => {
  const [activeTab, setActiveTab] = useState(0)
  const { theme } = useTheme()
  const { t } = useLanguage()

  const icons = [LayoutDashboard, ListTodo, BarChart3, Settings]
  const colors = ['from-blue-500 to-cyan-500', 'from-purple-500 to-pink-500', 'from-green-500 to-emerald-500', 'from-orange-500 to-red-500']
  
  const tabs = t.productShowcase.tabs.map((label, i) => ({
    icon: icons[i],
    label,
    color: colors[i],
  }))

  const screens = t.productShowcase.tabs.map((_, i) => ({
    title: t.productShowcase.tabs[i],
    description: t.productShowcase.subtitle,
    features: t.features.items.slice(i * 2, i * 2 + 3).map(item => item.title),
  }))

  return (
    <section className={`py-24 relative overflow-hidden ${theme === 'light' ? 'bg-white' : ''}`}>
      <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-b from-dark-light/30 to-dark' : 'bg-gradient-to-b from-slate-100 to-white'}`} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${theme === 'light' ? 'text-dark' : ''}`}>
            {t.productShowcase.title.split(' ').slice(0, 2).join(' ')} <span className="gradient-text">{t.productShowcase.title.split(' ').slice(2).join(' ')}</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
            {t.productShowcase.subtitle}
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 sm:gap-4 mb-8 flex-wrap">
          {tabs.map((tab, i) => (
            <motion.button
              key={tab.label}
              onClick={() => setActiveTab(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-full transition-all duration-300 ${
                activeTab === i
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                  : theme === 'dark' ? 'glass text-light/70 hover:text-light hover:bg-white/10' : 'bg-white border border-slate-200 text-dark/70 hover:text-dark hover:bg-slate-50'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="hidden sm:inline font-medium">{tab.label}</span>
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${theme === 'light' ? 'text-dark' : ''}`}>
                  {screens[activeTab]?.title}
                </h3>
                <p className={`mb-6 text-lg ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
                  {screens[activeTab].description}
                </p>
                <ul className="space-y-3">
                  {screens[activeTab].features.map((feature, i) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className={theme === 'dark' ? 'text-light/80' : 'text-dark/80'}>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className={`p-4 rounded-3xl ${theme === 'dark' ? 'glass-card' : 'bg-white border border-slate-200 shadow-lg'}`}>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-sm text-light/40 ml-2">{tabs[activeTab].label}</span>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-dark-light/50 rounded-2xl p-6 min-h-[300px]"
                >
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="glass-card p-4 rounded-xl">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${tabs[activeTab].color} mb-2`} />
                        <div className="h-2 bg-white/10 rounded w-3/4 mb-1" />
                        <div className="h-2 bg-white/10 rounded w-1/2" />
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="flex items-center gap-3 glass-card p-3 rounded-lg"
                      >
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tabs[activeTab].color} opacity-50`} />
                        <div className="flex-1">
                          <div className="h-2 bg-white/20 rounded w-1/3 mb-1" />
                          <div className="h-2 bg-white/10 rounded w-2/3" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
