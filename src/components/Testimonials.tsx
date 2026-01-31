import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const { theme } = useTheme()
  const { t } = useLanguage()

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'TechCorp',
      avatar: 'SJ',
      rating: 5,
      text: 'NexusAI has completely transformed how our team manages projects. The AI predictions are incredibly accurate and have helped us deliver 30% faster.',
    },
    {
      name: 'Michael Chen',
      role: 'Engineering Lead',
      company: 'InnovateLab',
      avatar: 'MC',
      rating: 5,
      text: 'The automation features alone have saved our team 10+ hours per week. Best investment we\'ve made for productivity.',
    },
    {
      name: 'Emily Davis',
      role: 'CEO',
      company: 'StartupXYZ',
      avatar: 'ED',
      rating: 5,
      text: 'From day one, NexusAI felt intuitive. Our entire company adopted it within a week. The ROI has been phenomenal.',
    },
    {
      name: 'David Kim',
      role: 'Operations Director',
      company: 'GlobalTech',
      avatar: 'DK',
      rating: 5,
      text: 'The analytics dashboard gives us insights we never had before. We can now predict bottlenecks before they happen.',
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % testimonials.length)
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className={`py-24 relative overflow-hidden ${theme === 'light' ? 'bg-slate-50' : ''}`}>
      <div className={`absolute top-1/2 left-0 w-96 h-96 rounded-full blur-3xl -translate-y-1/2 ${theme === 'dark' ? 'bg-primary/10' : 'bg-indigo-100'}`} />
      <div className={`absolute top-1/2 right-0 w-96 h-96 rounded-full blur-3xl -translate-y-1/2 ${theme === 'dark' ? 'bg-accent/10' : 'bg-pink-100'}`} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${theme === 'light' ? 'text-dark' : ''}`}>
            {t.testimonials.title.split(' ').slice(0, 2).join(' ')} <span className="gradient-text">{t.testimonials.title.split(' ').slice(2).join(' ')}</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-light/60' : 'text-dark/60'}`}>
            {t.testimonials.subtitle}
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className={`p-8 md:p-12 ${theme === 'dark' ? 'glass-card' : 'bg-white border border-slate-200 rounded-2xl shadow-lg'}`}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center text-3xl font-bold">
                    {testimonials[activeIndex].avatar}
                  </div>
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  
                  <p className={`text-lg md:text-xl mb-6 italic ${theme === 'dark' ? 'text-light/80' : 'text-dark/80'}`}>
                    "{testimonials[activeIndex].text}"
                  </p>
                  
                  <div>
                    <p className={`font-semibold text-lg ${theme === 'light' ? 'text-dark' : ''}`}>{testimonials[activeIndex].name}</p>
                    <p className={theme === 'dark' ? 'text-light/50' : 'text-dark/50'}>
                      {testimonials[activeIndex].role} at {testimonials[activeIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${theme === 'dark' ? 'glass hover:bg-white/10' : 'bg-white border border-slate-200 hover:bg-slate-50'}`}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === activeIndex ? 'w-8 bg-gradient-to-r from-primary to-accent' : 'bg-white/30'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextSlide}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${theme === 'dark' ? 'glass hover:bg-white/10' : 'bg-white border border-slate-200 hover:bg-slate-50'}`}
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
