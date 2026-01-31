import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Zap, Calendar, Users, BarChart3, Puzzle, Shield } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const Features = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const { theme } = useTheme()
  const { t } = useLanguage()

  const icons = [Zap, Calendar, Users, BarChart3, Puzzle, Shield]
  const colors = [
    'from-yellow-500 to-orange-500',
    'from-blue-500 to-cyan-500', 
    'from-green-500 to-emerald-500',
    'from-purple-500 to-pink-500',
    'from-red-500 to-rose-500',
    'from-indigo-500 to-violet-500',
  ]
  
  const features = t.features.items.map((item, i) => ({
    icon: icons[i],
    title: item.title,
    description: item.description,
    color: colors[i],
  }))

  return (
    <section id="features" className={`py-24 relative ${theme === 'light' ? 'bg-white' : ''}`}>
      <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-b from-dark via-dark-light/50 to-dark' : 'bg-gradient-to-b from-slate-50 via-white to-slate-50'}`} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${theme === 'light' ? 'text-dark' : ''}`}>
            {t.features.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="gradient-text">{t.features.title.split(' ').slice(-1)}</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
            {t.features.subtitle}
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group p-6 transition-all duration-300 cursor-pointer ${theme === 'dark' ? 'glass-card hover:bg-white/10' : 'bg-white border border-slate-200 rounded-2xl shadow-lg hover:shadow-xl'}`}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className={`text-xl font-semibold mb-2 group-hover:gradient-text transition-all ${theme === 'light' ? 'text-dark' : ''}`}>
                {feature.title}
              </h3>
              
              <p className={`transition-colors ${theme === 'dark' ? 'text-light/60 group-hover:text-light/80' : 'text-dark/60 group-hover:text-dark/80'}`}>
                {feature.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-medium">{t.features.learnMore}</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
