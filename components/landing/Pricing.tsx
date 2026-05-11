'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Zap, Star, ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'

const plans = {
  monthly: [
    {
      name: 'Starter',
      priceINR: '₹249',
      priceUSD: '$2.99',
      period: '/month',
      desc: 'Perfect for traders just getting started.',
      features: ['100 trades/month', 'AI trade summaries', 'Basic analytics', 'Emotion tracking', 'Mobile app access'],
      cta: 'Start Free Trial',
      highlight: false,
      badge: null,
    },
    {
      name: 'Pro',
      priceINR: '₹999',
      priceUSD: '$11.99',
      period: '/month',
      desc: 'For serious traders who want the edge.',
      features: ['Unlimited trades', 'Advanced AI analytics', 'Psychology reports', 'Trade replay', 'Export PDF reports', 'Priority support', 'Multi-market support', 'Cloud sync', 'Global & Indian Markets'],
      cta: 'Get Pro Access',
      highlight: true,
      badge: 'Most Popular',
    },
  ],
  yearly: [
    {
      name: 'Starter',
      priceINR: '₹1,999',
      priceUSD: '$23.99',
      period: '/year',
      desc: 'Perfect for traders just getting started.',
      features: ['100 trades/month', 'AI trade summaries', 'Basic analytics', 'Emotion tracking', 'Mobile app access'],
      cta: 'Start Free Trial',
      highlight: false,
      badge: 'Save 33%',
    },
    {
      name: 'Pro',
      priceINR: '₹7,999',
      priceUSD: '$95.99',
      period: '/year',
      desc: 'For serious traders who want the edge.',
      features: ['Unlimited trades', 'Advanced AI analytics', 'Psychology reports', 'Trade replay', 'Export PDF reports', 'Priority support', 'Multi-market support', 'Cloud sync', 'Global & Indian Markets'],
      cta: 'Get Pro Access',
      highlight: true,
      badge: 'Best Value',
    },
  ],
}

function SpotlightCard({ children, highlight }: { children: React.ReactNode; highlight: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative"
    >
      {hovered && highlight && (
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none z-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${pos.x}px ${pos.y}px, rgba(168,85,247,0.12), transparent 60%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}

export default function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly')
  const current = plans[billing]

  return (
    <section id="pricing" className="py-32 relative overflow-hidden">
      <div className="orb w-[600px] h-[600px] bg-purple-600/10 top-0 left-1/2 -translate-x-1/2" />
      <div className="orb w-[300px] h-[300px] bg-blue-600/8 bottom-0 right-1/4" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-label mb-6 inline-flex">Simple Pricing</span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight font-display mt-4 mb-4">
            Invest in your
            <br />
            <span className="text-gradient">trading edge.</span>
          </h2>
          <p className="text-white/40 text-lg">Start free. Upgrade when you're ready.</p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <span className={`text-sm font-medium transition-colors ${billing === 'monthly' ? 'text-white' : 'text-white/40'}`}>Monthly</span>
            <button
              onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${billing === 'yearly' ? 'bg-purple-500' : 'bg-white/10'}`}
            >
              <motion.div
                animate={{ x: billing === 'yearly' ? 24 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md"
              />
            </button>
            <span className={`text-sm font-medium transition-colors ${billing === 'yearly' ? 'text-white' : 'text-white/40'}`}>
              Yearly <span className="text-emerald-400 text-xs ml-1">Save up to 80%</span>
            </span>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="wait">
            {current.map((plan, i) => (
              <motion.div
                key={`${billing}-${plan.name}`}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <SpotlightCard highlight={plan.highlight}>
                  <motion.div
                    whileHover={{ scale: plan.highlight ? 1.02 : 1.01, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className={`relative rounded-3xl p-8 flex flex-col gap-6 h-full ${
                      plan.highlight ? 'border-gradient' : 'glass border border-white/[0.08]'
                    }`}
                    style={plan.highlight ? {
                      background: 'linear-gradient(135deg, rgba(168,85,247,0.1) 0%, rgba(99,102,241,0.06) 50%, rgba(59,130,246,0.08) 100%)',
                      boxShadow: '0 40px 100px rgba(0,0,0,0.5), 0 0 80px rgba(168,85,247,0.25)',
                    } : {}}
                  >
                    {/* Animated border glow for PRO */}
                    {plan.highlight && (
                      <div className="absolute inset-0 rounded-3xl pointer-events-none animate-border-glow opacity-0 hover:opacity-100 transition-opacity duration-500" />
                    )}

                    {/* Badge */}
                    {plan.badge && (
                      <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${
                        plan.highlight
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}>
                        {plan.highlight && <Star className="w-3 h-3 inline mr-1" />}
                        {plan.badge}
                      </div>
                    )}

                    <div>
                      <div className="text-sm font-semibold text-white/50 mb-2">{plan.name}</div>
                      <div className="flex items-end gap-2">
                        <span className="text-5xl font-bold tracking-tight">{plan.priceINR}</span>
                        <span className="text-white/40 text-sm mb-2">{plan.period}</span>
                      </div>
                      <div className="text-white/30 text-sm mt-1">{plan.priceUSD}{plan.period} USD</div>
                      <p className="text-white/40 text-sm mt-3">{plan.desc}</p>
                    </div>

                    <div className="flex flex-col gap-3 flex-1">
                      {plan.features.map((f) => (
                        <div key={f} className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.highlight ? 'bg-purple-500/20' : 'bg-white/5'}`}>
                            <Check className={`w-3 h-3 ${plan.highlight ? 'text-purple-400' : 'text-white/50'}`} />
                          </div>
                          <span className="text-sm text-white/60">{f}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/dashboard"
                      className={`flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                        plan.highlight ? 'btn-primary' : 'btn-secondary'
                      }`}
                    >
                      {plan.highlight && <Zap className="w-4 h-4" />}
                      {plan.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/30 text-sm mt-8"
        >
          No credit card required · Cancel anytime · 14-day free trial
        </motion.p>
      </div>
    </section>
  )
}
