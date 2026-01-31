import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, CheckCircle, Clock, Star } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const Stats = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [counts, setCounts] = useState([0, 0, 0, 0])
  const { theme } = useTheme()
  const { t } = useLanguage()

  const stats = [
    { icon: Users, value: 10000, suffix: '+', label: t.stats.users, color: 'from-blue-500 to-cyan-500' },
    { icon: CheckCircle, value: 500000, suffix: '+', label: t.stats.tasks, color: 'from-green-500 to-emerald-500' },
    { icon: Clock, value: 99.9, suffix: '%', label: t.stats.uptime, color: 'from-purple-500 to-pink-500' },
    { icon: Star, value: 4.9, suffix: '/5', label: t.stats.rating, color: 'from-yellow-500 to-orange-500' },
  ]

  useEffect(() => {
    if (inView) {
      stats.forEach((stat, index) => {
        const duration = 2000
        const steps = 60
        const increment = stat.value / steps
        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= stat.value) {
            current = stat.value
            clearInterval(timer)
          }
          setCounts(prev => {
            const newCounts = [...prev]
            newCounts[index] = current
            return newCounts
          })
        }, duration / steps)
      })
    }
  }, [inView])

  const formatNumber = (num: number, index: number) => {
    if (index === 0) return Math.floor(num).toLocaleString()
    if (index === 1) return Math.floor(num / 1000).toLocaleString() + 'K'
    if (index === 2) return num.toFixed(1)
    return num.toFixed(1)
  }

  return (
    <section className={`py-24 relative overflow-hidden ${theme === 'light' ? 'bg-white' : ''}`}>
      <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10' : 'bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50'}`} />
      
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`p-6 lg:p-8 text-center group transition-all duration-300 ${theme === 'dark' ? 'glass-card hover:bg-white/10' : 'bg-white border border-slate-200 rounded-2xl shadow-lg hover:shadow-xl'}`}
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}
              >
                <stat.icon className="w-7 h-7 text-white" />
              </motion.div>
              
              <div className="text-3xl lg:text-4xl font-bold mb-2 gradient-text">
                {formatNumber(counts[i], i)}{stat.suffix}
              </div>
              
              <p className={`transition-colors ${theme === 'dark' ? 'text-light/60 group-hover:text-light/80' : 'text-dark/60 group-hover:text-dark/80'}`}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
