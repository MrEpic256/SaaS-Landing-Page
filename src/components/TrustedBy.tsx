import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const TrustedBy = () => {
  const { theme } = useTheme()
  const { t } = useLanguage()
  const companies = [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'InnovateLab', logo: 'IL' },
    { name: 'DataFlow', logo: 'DF' },
    { name: 'CloudNine', logo: 'C9' },
    { name: 'QuantumAI', logo: 'QA' },
    { name: 'FutureStack', logo: 'FS' },
  ]

  return (
    <section className={`py-16 relative overflow-hidden ${theme === 'light' ? 'bg-slate-50' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center mb-10 ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}
        >
          {t.trustedBy.title.split('10,000+')[0]}<span className={`font-semibold ${theme === 'dark' ? 'text-light' : 'text-dark'}`}>10,000+</span>{t.trustedBy.title.split('10,000+')[1] || ' teams worldwide'}
        </motion.p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {companies.map((company, i) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="group cursor-pointer"
            >
              <div className="flex items-center gap-2 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <div className={`w-10 h-10 rounded-lg group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-secondary flex items-center justify-center font-bold text-sm transition-all duration-300 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`}>
                  {company.logo}
                </div>
                <span className={`text-lg font-semibold transition-colors ${theme === 'dark' ? 'text-light/70 group-hover:text-light' : 'text-dark/70 group-hover:text-dark'}`}>
                  {company.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedBy
