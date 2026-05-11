'use client'
import { motion } from 'framer-motion'
import { Shield, AlertTriangle, TrendingDown, Target, DollarSign } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts'

const drawdownData = [
  { d: '1', v: 0 }, { d: '2', v: -2.1 }, { d: '3', v: -1.4 }, { d: '4', v: -3.2 },
  { d: '5', v: -1.8 }, { d: '6', v: -0.9 }, { d: '7', v: -2.4 }, { d: '8', v: -1.2 },
  { d: '9', v: -0.6 }, { d: '10', v: -1.8 }, { d: '11', v: -0.4 }, { d: '12', v: -1.1 },
]

const riskMetrics = [
  { label: 'Max Drawdown', value: '-3.2%', status: 'good', icon: TrendingDown },
  { label: 'Risk per Trade', value: '1.2%', status: 'good', icon: Target },
  { label: 'Daily Loss Limit', value: '₹5,000', status: 'warning', icon: AlertTriangle },
  { label: 'Sharpe Ratio', value: '2.84', status: 'excellent', icon: Shield },
]

const statusColor: Record<string, string> = {
  excellent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  good: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  warning: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  danger: 'text-red-400 bg-red-500/10 border-red-500/20',
}

function RiskGauge({ score }: { score: number }) {
  const angle = (score / 100) * 180 - 90
  const color = score < 30 ? '#10b981' : score < 60 ? '#f59e0b' : '#ef4444'

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-24 overflow-hidden">
        <svg viewBox="0 0 200 100" className="w-full h-full">
          {/* Background arc */}
          <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="16" strokeLinecap="round" />
          {/* Colored arc */}
          <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke={color} strokeWidth="16" strokeLinecap="round"
            strokeDasharray={`${(score / 100) * 283} 283`} opacity={0.8} />
          {/* Needle */}
          <motion.line
            x1="100" y1="100" x2="100" y2="20"
            stroke="white" strokeWidth="2" strokeLinecap="round"
            initial={{ rotate: -90 }}
            animate={{ rotate: angle }}
            style={{ transformOrigin: '100px 100px' }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />
          <circle cx="100" cy="100" r="5" fill="white" />
        </svg>
      </div>
      <div className="text-3xl font-bold mt-2" style={{ color }}>{score}</div>
      <div className="text-sm text-white/40">Risk Score</div>
      <div className="text-xs font-semibold mt-1" style={{ color }}>
        {score < 30 ? 'Low Risk' : score < 60 ? 'Moderate Risk' : 'High Risk'}
      </div>
    </div>
  )
}

export default function RiskMeter() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">Risk Management</h2>
        <p className="text-sm text-white/40">Monitor and control your trading risk</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Gauge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-premium flex flex-col items-center justify-center py-8"
        >
          <RiskGauge score={24} />
          <div className="mt-6 text-center">
            <div className="text-xs text-white/30">Account is well protected</div>
          </div>
        </motion.div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 grid grid-cols-2 gap-4"
        >
          {riskMetrics.map((m) => (
            <div key={m.label} className={`glass rounded-2xl p-5 border ${statusColor[m.status]}`}>
              <m.icon className="w-5 h-5 mb-3" />
              <div className="text-2xl font-bold text-white mb-1">{m.value}</div>
              <div className="text-xs opacity-70">{m.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Drawdown chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card-premium"
      >
        <div className="text-sm font-semibold text-white mb-4">Drawdown History</div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={drawdownData}>
            <defs>
              <linearGradient id="ddGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="d" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, fontSize: 12 }}
              formatter={(v: number) => [`${v}%`, 'Drawdown']}
            />
            <Area type="monotone" dataKey="v" stroke="#ef4444" strokeWidth={2} fill="url(#ddGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Rules */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card-premium"
      >
        <div className="text-sm font-semibold text-white mb-4">Risk Rules</div>
        <div className="space-y-3">
          {[
            { rule: 'Max 2% risk per trade', status: true },
            { rule: 'Stop trading after 3 consecutive losses', status: true },
            { rule: 'Daily loss limit: ₹5,000', status: false },
            { rule: 'Max 5 trades per day', status: true },
          ].map((r) => (
            <div key={r.rule} className="flex items-center justify-between glass rounded-xl px-4 py-3">
              <span className="text-sm text-white/70">{r.rule}</span>
              <div className={`w-2 h-2 rounded-full ${r.status ? 'bg-emerald-400' : 'bg-orange-400'}`} />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
