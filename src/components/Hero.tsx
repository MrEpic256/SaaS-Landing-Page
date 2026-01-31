import { motion } from 'framer-motion'
import { Play, ArrowRight, Zap, BarChart3, Users } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const Hero = () => {
  const { theme } = useTheme()
  const { t } = useLanguage()
  
  const floatingCards = [
    { icon: Zap, label: 'AI Powered', color: 'from-yellow-500 to-orange-500', x: -60, y: 20 },
    { icon: BarChart3, label: '99% Accuracy', color: 'from-green-500 to-emerald-500', x: 60, y: -30 },
    { icon: Users, label: '10k+ Users', color: 'from-blue-500 to-cyan-500', x: 80, y: 60 },
  ]

  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-20 ${theme === 'light' ? 'bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50' : ''}`}>
      <div className={`absolute inset-0 ${theme === 'dark' ? 'animated-gradient-bg' : 'bg-gradient-to-br from-indigo-100/50 via-purple-100/50 to-pink-100/50'}`} />
      
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${theme === 'dark' ? 'glass' : 'bg-white/80 border border-indigo-200 shadow-lg'}`}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className={`text-sm ${theme === 'dark' ? 'text-light/70' : 'text-dark/70'}`}>{t.hero.badge}</span>
            </motion.div>

            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 ${theme === 'light' ? 'text-dark' : ''}`}>
              {t.hero.title1}{' '}
              <span className="gradient-text">{t.hero.title2}</span>{' '}
              {t.hero.title3}
            </h1>

            <p className={`text-lg sm:text-xl mb-8 max-w-xl mx-auto lg:mx-0 ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(99, 102, 241, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold text-lg glow-button flex items-center justify-center gap-2"
              >
                {t.hero.cta1}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-colors ${theme === 'dark' ? 'glass text-light hover:bg-white/10' : 'bg-white border border-slate-200 text-dark hover:bg-slate-50 shadow-lg'}`}
              >
                <Play className="w-5 h-5" />
                {t.hero.cta2}
              </motion.button>
            </div>

            <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 rounded-full border-2 bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white ${theme === 'dark' ? 'border-dark' : 'border-white'}`}
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className={`font-semibold ${theme === 'dark' ? 'text-light' : 'text-dark'}`}>10,000+</p>
                <p className={`text-sm ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>{t.hero.happyTeams}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className={`p-6 rounded-3xl shadow-2xl ${theme === 'dark' ? 'glass-card' : 'bg-white/90 border border-slate-200 backdrop-blur-lg'}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-sm text-light/50">NexusAI Dashboard</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">AI Analysis</p>
                        <p className="text-sm text-light/50">Running...</p>
                      </div>
                    </div>
                    <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        animate={{ width: ['0%', '100%'] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-full bg-gradient-to-r from-primary to-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {['Tasks', 'Progress', 'Team'].map((label, i) => (
                      <div key={label} className="p-3 rounded-xl bg-white/5 text-center">
                        <p className="text-2xl font-bold gradient-text">
                          {i === 0 ? '24' : i === 1 ? '87%' : '12'}
                        </p>
                        <p className="text-xs text-light/50">{label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="h-32 rounded-xl bg-white/5 p-3">
                    <div className="flex items-end h-full gap-2">
                      {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ delay: i * 0.1, duration: 0.5 }}
                          className="flex-1 rounded-t-md bg-gradient-to-t from-primary to-accent"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {floatingCards.map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.2 }}
                  className="absolute glass-card px-4 py-2 rounded-xl"
                  style={{
                    top: `${50 + card.y}%`,
                    left: `${card.x < 0 ? '-10%' : ''}`,
                    right: `${card.x > 0 ? '-10%' : ''}`,
                  }}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    className="flex items-center gap-2"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                      <card.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium">{card.label}</span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  )
}

export default Hero
