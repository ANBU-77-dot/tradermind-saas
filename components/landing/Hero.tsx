'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Play, TrendingUp, Brain, Zap, Shield, Sparkles, Activity, Globe, Flag } from 'lucide-react'
import Link from 'next/link'
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts'

const chartData = [
  { t: 'Jan', v: 4200 }, { t: 'Feb', v: 3800 }, { t: 'Mar', v: 5600 },
  { t: 'Apr', v: 4900 }, { t: 'May', v: 6800 }, { t: 'Jun', v: 6200 },
  { t: 'Jul', v: 8100 }, { t: 'Aug', v: 7400 }, { t: 'Sep', v: 9600 },
  { t: 'Oct', v: 8800 }, { t: 'Nov', v: 11200 }, { t: 'Dec', v: 13400 },
]

const floatingCards = [
  { icon: TrendingUp, label: 'P&L Today',  value: '+₹1,84,200', sub: '+8.4% · All Markets', color: '#10b981', glow: 'rgba(16,185,129,0.35)',  pos: 'top-[6%] -right-4 lg:right-[-24px]' },
  { icon: Brain,      label: 'AI Signal',  value: '94% BUY',    sub: 'EUR/USD · High conf.', color: '#a855f7', glow: 'rgba(168,85,247,0.35)', pos: 'top-[40%] -right-6 lg:right-[-32px]' },
  { icon: Shield,     label: 'Risk Score', value: 'Low · 24',   sub: 'Capital protected',   color: '#3b82f6', glow: 'rgba(59,130,246,0.35)',  pos: 'bottom-[12%] -right-2 lg:right-[-16px]' },
]

function Counter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    let raf: number
    const start = performance.now()
    const dur = 2000
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1)
      const ease = 1 - Math.pow(1 - p, 4)
      setVal(Math.floor(ease * end))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end])
  return <>{val.toLocaleString()}{suffix}</>
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const springX = useSpring(mouseX, { stiffness: 30, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 30, damping: 20 })

  const orbX = useTransform(springX, [0, 1], ['-30%', '130%'])
  const orbY = useTransform(springY, [0, 1], ['-30%', '130%'])
  const gradX = useTransform(springX, [0, 1], ['30%', '70%'])
  const gradY = useTransform(springY, [0, 1], ['30%', '70%'])

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    mouseX.set((e.clientX - r.left) / r.width)
    mouseY.set((e.clientY - r.top) / r.height)
  }, [mouseX, mouseY])

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [onMouseMove])

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">

      {/* ── Layered background ── */}
      <div className="absolute inset-0 bg-[#060608]" />

      {/* Cursor-reactive gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: useTransform(
            [gradX, gradY],
            ([x, y]) => `radial-gradient(900px circle at ${x} ${y}, rgba(168,85,247,0.09), transparent 60%)`
          ),
        }}
      />

      {/* Animated mesh orbs */}
      <motion.div
        className="orb-static w-[1000px] h-[1000px] opacity-[0.10]"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, #4f46e5 40%, transparent 70%)', left: orbX, top: orbY }}
      />
      <div className="orb w-[700px] h-[700px] opacity-[0.14]" style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)', top: '-15%', left: '-15%', animationDelay: '0s' }} />
      <div className="orb w-[500px] h-[500px] opacity-[0.10]" style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)', bottom: '-8%', right: '-8%', animationDelay: '-4s' }} />
      <div className="orb w-[400px] h-[400px] opacity-[0.08]" style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)', top: '45%', left: '10%', animationDelay: '-8s' }} />

      {/* Fine grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-100" />

      {/* Radial vignette */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 35%, rgba(6,6,8,0.85) 100%)' }} />

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.015]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)' }} />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* Left */}
          <div className="flex flex-col gap-7">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <span className="section-label">
                <Sparkles className="w-3 h-3" /> AI-Powered Trading Intelligence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(3rem,7.5vw,5.8rem)] font-bold leading-[1.0] tracking-[-0.035em] font-display"
            >
              Your AI Trading
              <br />
              <span className="text-gradient">Journal.</span>
              <br />
              <span className="text-white/90">Reimagined.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[1.1rem] text-white/45 leading-[1.8] max-w-[480px]"
            >
              Track every trade, understand your psychology, and improve performance using powerful AI insights — across every market, globally.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="flex flex-wrap gap-3"
            >
              <Link href="/dashboard" className="btn-primary text-sm px-7 py-3.5 group">
                Start Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="btn-secondary text-sm px-7 py-3.5">
                <Play className="w-4 h-4 fill-white/50" /> Watch Demo
              </button>
            </motion.div>

            {/* Market badges */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="flex flex-wrap gap-2"
            >
              {[
                { icon: Flag,   label: 'Indian Markets', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' },
                { icon: Globe,  label: 'Forex & Metals',  color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
                { icon: Zap,    label: 'Crypto',          color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
              ].map(b => (
                <span key={b.label} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${b.color}`}>
                  <b.icon className="w-3 h-3" /> {b.label}
                </span>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.85 }}
              className="flex gap-8 pt-5 border-t border-white/[0.06]"
            >
              {[
                { end: 24000,   suffix: '+', label: 'Active Traders',      color: 'text-purple-400' },
                { end: 2400000, suffix: '+', label: 'Trades Analyzed',     color: 'text-blue-400' },
                { end: 34,      suffix: '%', label: 'Avg Win Rate Boost',  color: 'text-emerald-400' },
              ].map((s) => (
                <div key={s.label}>
                  <div className={`text-2xl font-bold tracking-tight ${s.color}`}>
                    <Counter end={s.end} suffix={s.suffix} />
                  </div>
                  <div className="text-xs text-white/35 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -8 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
            style={{ perspective: 1200 }}
          >
            {/* Glow behind card */}
            <div className="absolute inset-0 rounded-3xl opacity-40" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(168,85,247,0.5), transparent 70%)', filter: 'blur(50px)', transform: 'scale(1.15)' }} />

            {/* Main card */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative glass-ultra rounded-3xl p-6 border-gradient"
              style={{ boxShadow: '0 60px 160px rgba(0,0,0,0.8), 0 0 100px rgba(168,85,247,0.2), inset 0 1px 0 rgba(255,255,255,0.1)' }}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="text-xs text-white/35 mb-1 tracking-wide">Portfolio P&L · All Markets</div>
                  <div className="text-[2.2rem] font-bold text-emerald-400 tracking-tight leading-none">+₹1,04,280</div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-xs text-emerald-400/70">↑ 24.6% this month</span>
                    <span className="text-white/20">·</span>
                    <span className="text-xs text-white/30">$13,482 USD</span>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {['1D','1W','1M','1Y'].map((t) => (
                    <button key={t} className={`text-[11px] px-2.5 py-1 rounded-lg transition-all font-medium ${t === '1M' ? 'bg-purple-500/25 text-purple-300' : 'text-white/25 hover:text-white/50'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div className="h-44 -mx-1">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity={0.55} />
                        <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="t" tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'rgba(10,10,14,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 10, fontSize: 11 }} labelStyle={{ color: 'rgba(255,255,255,0.4)' }} itemStyle={{ color: '#a855f7' }} />
                    <Area type="monotone" dataKey="v" stroke="#a855f7" strokeWidth={2.5} fill="url(#hg)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Metrics row */}
              <div className="grid grid-cols-3 gap-2.5 mt-4">
                {[
                  { label: 'Win Rate', value: '72%',  color: 'text-emerald-400', bg: 'bg-emerald-500/8' },
                  { label: 'Trades',   value: '148',  color: 'text-blue-400',    bg: 'bg-blue-500/8' },
                  { label: 'Avg R:R',  value: '2.4x', color: 'text-purple-400',  bg: 'bg-purple-500/8' },
                ].map((m) => (
                  <div key={m.label} className={`${m.bg} glass rounded-xl p-3 text-center`}>
                    <div className={`text-base font-bold ${m.color}`}>{m.value}</div>
                    <div className="text-[10px] text-white/35 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Live indicator */}
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/[0.05]">
                <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[10px] text-white/30 tracking-wide">AI analyzing your trades in real-time</span>
                <Activity className="w-3 h-3 text-purple-400/60 ml-auto" />
              </div>
            </motion.div>

            {/* Floating cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={card.label}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4 + i * 1.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.9 }}
                className={`absolute ${card.pos} glass-ultra rounded-2xl p-3.5 min-w-[160px] z-10`}
                style={{ boxShadow: `0 24px 60px rgba(0,0,0,0.6), 0 0 24px ${card.glow}`, border: `1px solid ${card.color}28` }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: card.color + '18' }}>
                    <card.icon className="w-3.5 h-3.5" style={{ color: card.color }} />
                  </div>
                  <span className="text-[10px] text-white/40 font-medium">{card.label}</span>
                </div>
                <div className="text-base font-bold" style={{ color: card.color }}>{card.value}</div>
                <div className="text-[10px] text-white/30 mt-0.5">{card.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-white/20 tracking-[0.25em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  )
}
