'use client'
import { motion } from 'framer-motion'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  LineChart, Line, XAxis, Tooltip, AreaChart, Area
} from 'recharts'
import { Brain, AlertTriangle, TrendingUp, Heart } from 'lucide-react'

const radarData = [
  { subject: 'Discipline', score: 85 }, { subject: 'Risk Mgmt', score: 72 },
  { subject: 'Patience', score: 90 }, { subject: 'Execution', score: 68 },
  { subject: 'Analysis', score: 88 }, { subject: 'Psychology', score: 76 },
]

const emotionTimeline = [
  { date: 'W1', fomo: 40, fear: 30, greed: 20, confidence: 80 },
  { date: 'W2', fomo: 60, fear: 45, greed: 35, confidence: 65 },
  { date: 'W3', fomo: 30, fear: 20, greed: 25, confidence: 85 },
  { date: 'W4', fomo: 20, fear: 15, greed: 15, confidence: 90 },
]

const behaviors = [
  { label: 'FOMO Trades', count: 8, impact: '-₹4,200', severity: 'high', icon: AlertTriangle },
  { label: 'Revenge Trades', count: 3, impact: '-₹1,800', severity: 'medium', icon: AlertTriangle },
  { label: 'Early Exits', count: 14, impact: '-₹8,600', severity: 'high', icon: TrendingUp },
  { label: 'Overtrading', count: 5, impact: '-₹2,400', severity: 'medium', icon: Brain },
]

const severityColor: Record<string, string> = {
  high: 'text-red-400 bg-red-500/10 border-red-500/20',
  medium: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  low: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
}

export default function Psychology() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">Trading Psychology</h2>
        <p className="text-sm text-white/40">Understand your emotional patterns</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-premium"
        >
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-4 h-4 text-purple-400" />
            <div className="text-sm font-semibold text-white">Trader Profile</div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
              <Radar name="Score" dataKey="score" stroke="#a855f7" fill="#a855f7" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Emotion timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-premium"
        >
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-4 h-4 text-pink-400" />
            <div className="text-sm font-semibold text-white">Emotion Timeline</div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={emotionTimeline}>
              <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="confidence" stroke="#10b981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="fomo" stroke="#ef4444" strokeWidth={2} dot={false} strokeDasharray="4 2" />
              <Line type="monotone" dataKey="fear" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            {[{ label: 'Confidence', color: '#10b981' }, { label: 'FOMO', color: '#ef4444' }, { label: 'Fear', color: '#f59e0b' }].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-3 h-0.5 rounded" style={{ background: l.color }} />
                <span className="text-xs text-white/40">{l.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Behavioral patterns */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card-premium"
      >
        <div className="text-sm font-semibold text-white mb-4">Behavioral Patterns Detected</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {behaviors.map((b) => (
            <div key={b.label} className={`glass rounded-xl p-4 border ${severityColor[b.severity]}`}>
              <b.icon className="w-5 h-5 mb-3" />
              <div className="font-semibold text-white text-sm mb-1">{b.label}</div>
              <div className="text-2xl font-bold text-white mb-1">{b.count}x</div>
              <div className="text-xs opacity-70">{b.impact} impact</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* AI recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card-premium border border-purple-500/20"
        style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.05), rgba(99,102,241,0.03))' }}
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
            <Brain className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <div className="font-semibold text-white mb-2">AI Psychology Report</div>
            <p className="text-sm text-white/60 leading-relaxed">
              Your biggest opportunity is addressing early exits — you're leaving ₹8,600/month on the table. 
              Your confidence score has improved 25% over the last 4 weeks. Focus on holding winners longer 
              by setting a rule: never exit a trade before it hits your first target unless stopped out.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
