import { motion } from 'framer-motion'
import { UserPlus, FolderKanban, Sparkles } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const HowItWorks = () => {
  const { theme } = useTheme()
  const { t } = useLanguage()
  const icons = [UserPlus, FolderKanban, Sparkles]
  const colors = ['from-blue-500 to-cyan-500', 'from-purple-500 to-pink-500', 'from-orange-500 to-red-500']
  
  const steps = t.howItWorks.steps.map((step, i) => ({
    number: `0${i + 1}`,
    icon: icons[i],
    title: step.title,
    description: step.description,
    color: colors[i],
  }))

  return (
    <section id="about" className={`py-24 relative overflow-hidden ${theme === 'light' ? 'bg-white' : ''}`}>
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl ${theme === 'dark' ? 'bg-primary/10' : 'bg-indigo-100'}`} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${theme === 'light' ? 'text-dark' : ''}`}>
            {t.howItWorks.title.split(' ').slice(0, 2).join(' ')}{' '}
            <span className="gradient-text">{t.howItWorks.title.split(' ').slice(2).join(' ')}</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent -translate-y-1/2" />
          
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              <div className={`p-8 text-center relative z-10 transition-all duration-300 group ${theme === 'dark' ? 'glass-card hover:bg-white/10' : 'bg-white border border-slate-200 rounded-2xl shadow-lg hover:shadow-xl'}`}>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <step.icon className="w-10 h-10 text-white" />
                </motion.div>
                
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center text-sm font-bold gradient-text ${theme === 'dark' ? 'bg-dark' : 'bg-white'}`}>
                  {step.number}
                </div>
                
                <h3 className={`text-2xl font-bold mb-3 group-hover:gradient-text transition-all ${theme === 'light' ? 'text-dark' : ''}`}>
                  {step.title}
                </h3>
                
                <p className={`transition-colors ${theme === 'dark' ? 'text-light/60 group-hover:text-light/80' : 'text-dark/60 group-hover:text-dark/80'}`}>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(99, 102, 241, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold text-lg glow-button"
          >
            {t.hero.cta1}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
