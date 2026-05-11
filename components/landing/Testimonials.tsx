'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Arjun Sharma',
    role: 'Full-time F&O Trader',
    avatar: 'AS',
    color: 'from-purple-500 to-blue-500',
    stars: 5,
    text: 'TraderMind completely changed how I approach trading. The AI caught that I was revenge trading every Tuesday — something I never noticed in 3 years. My win rate went from 48% to 71% in 2 months.',
    stats: '+71% win rate',
  },
  {
    name: 'Priya Nair',
    role: 'Swing Trader · Mumbai',
    avatar: 'PN',
    color: 'from-pink-500 to-purple-500',
    stars: 5,
    text: 'The psychology reports are insane. I realized I was cutting winners too early out of fear. The trade replay feature helped me see exactly where I was going wrong. Best investment I\'ve made.',
    stats: '+34% avg profit',
  },
  {
    name: 'Rahul Mehta',
    role: 'Crypto & Equity Trader',
    avatar: 'RM',
    color: 'from-blue-500 to-emerald-500',
    stars: 5,
    text: 'The dashboard is absolutely stunning. I\'ve tried 6 trading journals before — nothing comes close to TraderMind. The AI insights are genuinely useful, not just generic advice.',
    stats: '3x better RR ratio',
  },
  {
    name: 'Sneha Patel',
    role: 'Options Trader · Ahmedabad',
    avatar: 'SP',
    color: 'from-emerald-500 to-blue-500',
    stars: 5,
    text: 'I was skeptical about AI trading tools but TraderMind proved me wrong. The emotion detection feature is eerily accurate. It flagged my FOMO trades before I even realized I was making them.',
    stats: '-60% losing trades',
  },
  {
    name: 'Vikram Singh',
    role: 'Prop Trader · Delhi',
    avatar: 'VS',
    color: 'from-orange-500 to-pink-500',
    stars: 5,
    text: 'Our entire prop firm uses TraderMind now. The multi-account portfolio view and risk analytics are exactly what we needed. The team loves the clean, premium interface.',
    stats: '12 traders onboarded',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((c) => (c + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const go = (dir: number) => {
    setDirection(dir)
    setCurrent((c) => (c + dir + testimonials.length) % testimonials.length)
  }

  const t = testimonials[current]

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div className="orb w-[400px] h-[400px] bg-blue-600/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-label mb-6 inline-flex">Loved by traders</span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight font-display mt-4">
            Real results.
            <br />
            <span className="text-gradient">Real traders.</span>
          </h2>
        </motion.div>

        {/* Main testimonial */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-3xl p-10 border border-white/8 relative"
              style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.4)' }}
            >
              <Quote className="w-10 h-10 text-purple-500/30 mb-6" />

              <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light mb-8">
                "{t.text}"
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{t.name}</div>
                    <div className="text-sm text-white/40">{t.role}</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="text-sm font-bold text-emerald-400">{t.stats}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-purple-500' : 'w-1.5 bg-white/20'}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
                <ChevronLeft className="w-4 h-4 text-white/60" />
              </button>
              <button onClick={() => go(1)} className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
                <ChevronRight className="w-4 h-4 text-white/60" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini cards */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
              whileHover={{ scale: 1.05 }}
              className={`glass rounded-2xl p-3 text-center transition-all duration-300 ${i === current ? 'border border-purple-500/40 bg-purple-500/5' : 'border border-transparent'}`}
            >
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold mx-auto mb-2`}>
                {t.avatar}
              </div>
              <div className="text-xs text-white/50 truncate">{t.name.split(' ')[0]}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
