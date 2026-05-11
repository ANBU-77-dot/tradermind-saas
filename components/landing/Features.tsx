'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, TrendingUp, Shield, Heart, BarChart3, RefreshCw, AlertTriangle, Briefcase, Globe, Cloud } from 'lucide-react'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
  PieChart, Pie,
} from 'recharts'

const radarData = [
  { subject: 'Discipline', A: 85 }, { subject: 'Risk Mgmt', A: 72 },
  { subject: 'Patience', A: 90 }, { subject: 'Execution', A: 68 },
  { subject: 'Analysis', A: 88 }, { subject: 'Psychology', A: 76 },
]

const barData = [
  { day: 'Mon', wins: 4, losses: 1 }, { day: 'Tue', wins: 6, losses: 2 },
  { day: 'Wed', wins: 3, losses: 3 }, { day: 'Thu', wins: 7, losses: 1 },
  { day: 'Fri', wins: 5, losses: 2 },
]

const pieData = [
  { name: 'Wins', value: 72, color: '#10b981' },
  { name: 'Losses', value: 28, color: '#ef4444' },
]

const features = [
  {
    icon: Brain,
    label: 'AI Trade Analysis',
    title: 'Every trade, deeply understood.',
    desc: 'Our AI dissects each trade — entry timing, exit quality, market context — and delivers actionable insights you can act on immediately.',
    color: 'purple',
    visual: 'ai',
  },
  {
    icon: Heart,
    label: 'Emotion Detection',
    title: 'Trade with clarity, not emotion.',
    desc: 'TraderMind detects emotional patterns in your trading — FOMO, revenge trading, overconfidence — and helps you break the cycle.',
    color: 'pink',
    visual: 'radar',
  },
  {
    icon: Shield,
    label: 'Smart Risk Analytics',
    title: 'Risk managed. Capital protected.',
    desc: 'Real-time risk scoring, drawdown alerts, and position sizing recommendations keep your account safe.',
    color: 'blue',
    visual: 'bar',
  },
  {
    icon: TrendingUp,
    label: 'Performance Insights',
    title: 'See exactly where you win.',
    desc: 'Deep-dive analytics reveal your best setups, optimal trading hours, and which instruments you dominate.',
    color: 'emerald',
    visual: 'pie',
  },
]

const colorMap: Record<string, { text: string; bg: string; border: string; glow: string }> = {
  purple: { text: 'text-purple-400', bg: 'from-purple-500/20 to-purple-500/5', border: 'border-purple-500/20', glow: 'rgba(168,85,247,0.3)' },
  pink:   { text: 'text-pink-400',   bg: 'from-pink-500/20 to-pink-500/5',     border: 'border-pink-500/20',   glow: 'rgba(236,72,153,0.3)' },
  blue:   { text: 'text-blue-400',   bg: 'from-blue-500/20 to-blue-500/5',     border: 'border-blue-500/20',   glow: 'rgba(59,130,246,0.3)' },
  emerald:{ text: 'text-emerald-400',bg: 'from-emerald-500/20 to-emerald-500/5',border:'border-emerald-500/20',glow: 'rgba(16,185,129,0.3)' },
}

function AIVisual() {
  return (
    <div className="space-y-3">
      {[
        { label: 'Entry Quality', score: 88, color: '#a855f7' },
        { label: 'Exit Timing', score: 74, color: '#3b82f6' },
        { label: 'Risk/Reward', score: 92, color: '#10b981' },
        { label: 'Market Context', score: 65, color: '#f59e0b' },
      ].map((item) => (
        <div key={item.label}>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-white/50">{item.label}</span>
            <span className="text-white/80 font-semibold">{item.score}/100</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${item.score}%` }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
              className="h-full rounded-full"
              style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }}
            />
          </div>
        </div>
      ))}
      <div className="mt-4 glass rounded-xl p-3 border border-purple-500/20">
        <div className="text-xs text-purple-400 font-semibold mb-1">🤖 AI Insight</div>
        <div className="text-xs text-white/50">Your exit timing is 18% below your entry quality. Consider using trailing stops to capture more profit.</div>
      </div>
    </div>
  )
}

function RadarVisual() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart data={radarData}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
        <Radar name="Score" dataKey="A" stroke="#ec4899" fill="#ec4899" fillOpacity={0.15} strokeWidth={2} />
      </RadarChart>
    </ResponsiveContainer>
  )
}

function BarVisual() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={barData} barGap={4}>
        <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip contentStyle={{ background: 'rgba(10,10,10,0.9)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: 8, fontSize: 12 }} />
        <Bar dataKey="wins" fill="#10b981" radius={[4,4,0,0]} />
        <Bar dataKey="losses" fill="#ef4444" radius={[4,4,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

function PieVisual() {
  return (
    <div className="flex items-center gap-6">
      <ResponsiveContainer width={180} height={180}>
        <PieChart>
          <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={0}>
            {pieData.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-3">
        {pieData.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: d.color }} />
            <span className="text-sm text-white/60">{d.name}</span>
            <span className="text-sm font-bold text-white ml-auto">{d.value}%</span>
          </div>
        ))}
        <div className="text-xs text-white/30 pt-2">Based on 148 trades</div>
      </div>
    </div>
  )
}

const visuals: Record<string, React.ReactNode> = {
  ai: <AIVisual />,
  radar: <RadarVisual />,
  bar: <BarVisual />,
  pie: <PieVisual />,
}

function FeatureBlock({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const c = colorMap[feature.color]
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}
    >
      {/* Text */}
      <div className={`flex flex-col gap-6 ${!isEven ? 'lg:col-start-2' : ''}`}>
        <span className="section-label w-fit">
          <feature.icon className="w-3 h-3" />
          {feature.label}
        </span>
        <h3 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight font-display">
          {feature.title}
        </h3>
        <p className="text-white/50 text-lg leading-relaxed">{feature.desc}</p>
        <button className={`w-fit text-sm font-semibold ${c.text} flex items-center gap-2 hover:gap-3 transition-all`}>
          Learn more →
        </button>
      </div>

      {/* Visual */}
      <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
          className={`glass-strong rounded-3xl p-8 border ${c.border}`}
          style={{ boxShadow: `0 40px 80px rgba(0,0,0,0.4), 0 0 40px ${c.glow}` }}
        >
          <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${c.bg} flex items-center justify-center mb-6`}>
            <feature.icon className={`w-5 h-5 ${c.text}`} />
          </div>
          {visuals[feature.visual]}
        </motion.div>
      </div>
    </motion.div>
  )
}

const moreFeatures = [
  { icon: RefreshCw, label: 'Trade Replay', desc: 'Replay any trade frame-by-frame with AI commentary.' },
  { icon: AlertTriangle, label: 'Mistake Detection', desc: 'AI flags repeated mistakes before they cost you.' },
  { icon: Briefcase, label: 'Portfolio Tracking', desc: 'Multi-account portfolio with real-time sync.' },
  { icon: Globe, label: 'Multi-Market', desc: 'Stocks, F&O, Crypto, Forex — all in one place.' },
  { icon: Cloud, label: 'Cloud Sync', desc: 'Access your journal from any device, anywhere.' },
  { icon: BarChart3, label: 'Advanced Reports', desc: 'Export detailed PDF reports for tax and review.' },
]

export default function Features() {
  return (
    <section id="features" className="py-32 relative overflow-hidden">
      <div className="orb w-[600px] h-[600px] bg-purple-600/10 top-[20%] right-[-200px]" />
      <div className="orb w-[400px] h-[400px] bg-blue-600/10 bottom-[10%] left-[-100px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="section-label mb-6 inline-flex">Everything you need to trade better</span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight font-display mt-4">
            Built for serious traders.
            <br />
            <span className="text-gradient">Powered by AI.</span>
          </h2>
        </motion.div>

        {/* Main feature blocks */}
        <div className="space-y-32">
          {features.map((f, i) => <FeatureBlock key={f.label} feature={f} index={i} />)}
        </div>

        {/* More features grid */}
        <div className="mt-32 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {moreFeatures.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-premium group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-purple-500/10 transition-colors">
                <f.icon className="w-5 h-5 text-white/50 group-hover:text-purple-400 transition-colors" />
              </div>
              <div className="font-semibold text-white mb-2">{f.label}</div>
              <div className="text-sm text-white/40">{f.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
