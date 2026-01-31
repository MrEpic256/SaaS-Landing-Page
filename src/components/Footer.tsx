import { motion } from 'framer-motion'
import { Sparkles, Twitter, Linkedin, Github, Youtube, Send } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const Footer = () => {
  const { theme } = useTheme()
  const { t } = useLanguage()
  
  const footerLinks = {
    [t.footer.product]: t.footer.links.product,
    [t.footer.company]: t.footer.links.company,
    [t.footer.resources]: t.footer.links.resources,
    [t.footer.legal]: t.footer.links.legal,
  }

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ]

  return (
    <footer id="contact" className={`pt-20 pb-8 relative overflow-hidden ${theme === 'light' ? 'bg-slate-100' : ''}`}>
      <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-t from-dark-light/50 to-transparent' : 'bg-gradient-to-t from-slate-200/50 to-transparent'}`} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <motion.a
              href="#"
              className="flex items-center gap-2 mb-4 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">NexusAI</span>
            </motion.a>
            
            <p className={`mb-6 max-w-xs ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
              {t.footer.description}
            </p>

            <div className="mb-6">
              <p className={`text-sm font-medium mb-3 ${theme === 'light' ? 'text-dark' : ''}`}>{t.footer.newsletter}</p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder={t.footer.placeholder}
                  className={`flex-1 px-4 py-2 rounded-lg border focus:outline-none focus:border-primary transition-colors ${theme === 'dark' ? 'bg-white/5 border-white/10 text-light placeholder:text-light/40' : 'bg-white border-slate-200 text-dark placeholder:text-dark/40'}`}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </form>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${theme === 'dark' ? 'glass hover:bg-white/10' : 'bg-white border border-slate-200 hover:bg-slate-50'}`}
                  aria-label={social.label}
                >
                  <social.icon className={`w-5 h-5 ${theme === 'dark' ? 'text-light/70 hover:text-light' : 'text-dark/70 hover:text-dark'}`} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className={`font-semibold mb-4 ${theme === 'light' ? 'text-dark' : ''}`}>{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className={`text-sm transition-colors ${theme === 'dark' ? 'text-light/60 hover:text-light' : 'text-dark/60 hover:text-dark'}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`pt-8 border-t ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className={`text-sm ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`}>
              {t.footer.copyright}
            </p>
            
            <div className="flex items-center gap-6">
              <a href="#" className={`text-sm transition-colors ${theme === 'dark' ? 'text-light/40 hover:text-light' : 'text-dark/40 hover:text-dark'}`}>
                Privacy
              </a>
              <a href="#" className={`text-sm transition-colors ${theme === 'dark' ? 'text-light/40 hover:text-light' : 'text-dark/40 hover:text-dark'}`}>
                Terms
              </a>
              <a href="#" className={`text-sm transition-colors ${theme === 'dark' ? 'text-light/40 hover:text-light' : 'text-dark/40 hover:text-dark'}`}>
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
