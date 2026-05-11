'use client'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function CTA() {
  return (
    <section className="py-40 relative overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/15 to-transparent" />
      <div className="orb w-[800px] h-[800px] opacity-[0.12]" style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div className="orb w-[400px] h-[400px] opacity-[0.08]" style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)', top: '20%', left: '20%' }} />
      <div className="orb w-[300px] h-[300px] opacity-[0.07]" style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)', bottom: '20%', right: '20%' }} />

      {/* Grid */}
      <div className="absolute inset-0 grid-overlay" />

      {/* Radial vignette */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(6,6,8,0.9) 100%)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="section-label mb-8 inline-flex">
            <Sparkles className="w-3 h-3" /> Start today — it's free
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-bold tracking-[-0.03em] font-display leading-[1.0] mb-8 mt-6"
        >
          Trade Smarter.
          <br />
          <span className="text-gradient">Grow Faster.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-xl text-white/40 mb-12 max-w-xl mx-auto leading-relaxed"
        >
          Join 24,000+ traders who use TraderMind to understand their edge and grow their accounts consistently.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link href="/dashboard" className="btn-primary text-base px-8 py-4 group">
            <Zap className="w-5 h-5" />
            Start Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="#pricing" className="btn-secondary text-base px-8 py-4">
            View Pricing
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-6 mt-14 text-sm text-white/25 flex-wrap"
        >
          {['No credit card required', '14-day free trial', 'Cancel anytime'].map((t, i) => (
            <span key={t} className="flex items-center gap-2">
              {i > 0 && <span className="w-1 h-1 rounded-full bg-white/15" />}
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
