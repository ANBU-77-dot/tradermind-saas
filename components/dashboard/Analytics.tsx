'use client'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  ScatterChart, Scatter, ZAxis, BarChart, Bar, Cell, LineChart, Line
} from 'recharts'

const monthlyPnl = [
  { month: 'Jan', pnl: 12400, trades: 28 }, { month: 'Feb', pnl: -3200, trades: 22 },
  { month: 'Mar', pnl: 18600, trades: 35 }, { month: 'Apr', pnl: 9800, trades: 30 },
  { month: 'May', pnl: 24200, trades: 42 }, { month: 'Jun', pnl: 16800, trades: 38 },
  { month: 'Jul', pnl: 31400, trades: 45 }, { month: 'Aug', pnl: 22600, trades: 40 },
  { month: 'Sep', pnl: 38200, trades: 52 }, { month: 'Oct', pnl: 28800, trades: 44 },
  { month: 'Nov', pnl: 42600, trades: 58 }, { month: 'Dec', pnl: 51200, trades: 62 },
]

const heatmapHours = ['9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM']
const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const heatmapValues = [
  [120, 240, 180, -80, 200, 160, 280],
  [-40, 160, 240, 120, 280, 200, 320],
  [200, -60, 320, 180, 240, 140, 280],
  [80, 220, 140, 240, 320, 180, 360],
  [180, 280, 200, 160, 380, 240, 420],
]

function getHeatColor(val: number) {
  if (val > 300) return 'rgba(16,185,129,0.9)'
  if (val > 150) return 'rgba(16,185,129,0.6)'
  if (val > 0) return 'rgba(16,185,129,0.3)'
  if (val > -100) return 'rgba(239,68,68,0.3)'
  return 'rgba(239,68,68,0.7)'
}

const setupPerformance = [
  { setup: 'Breakout', winRate: 78, trades: 42, pnl: 28400 },
  { setup: 'Reversal', winRate: 65, trades: 28, pnl: 14200 },
  { setup: 'Trend Follow', winRate: 82, trades: 56, pnl: 38600 },
  { setup: 'Gap Fill', winRate: 58, trades: 18, pnl: 6800 },
  { setup: 'VWAP Bounce', winRate: 71, trades: 34, pnl: 19200 },
]

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Analytics</h2>
          <p className="text-sm text-white/40">Deep performance analysis</p>
        </div>
        <div className="flex gap-2">
          {['1M', '3M', '6M', '1Y'].map((t) => (
            <button key={t} className={`text-xs px-3 py-1.5 rounded-lg transition-all ${t === '1Y' ? 'bg-purple-500/20 text-purple-400' : 'text-white/30 hover:text-white/60'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Monthly P&L */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-premium"
      >
        <div className="text-sm font-semibold text-white mb-4">Monthly P&L</div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={monthlyPnl}>
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 8, fontSize: 12 }}
              formatter={(v: number) => [`₹${v.toLocaleString()}`, 'P&L']}
            />
            <Bar dataKey="pnl" radius={[6, 6, 0, 0]}>
              {monthlyPnl.map((entry, i) => (
                <Cell key={i} fill={entry.pnl > 0 ? '#10b981' : '#ef4444'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-premium"
        >
          <div className="text-sm font-semibold text-white mb-4">Performance Heatmap</div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="text-white/30 font-normal pb-2 text-left w-12"></th>
                  {heatmapHours.map((h) => (
                    <th key={h} className="text-white/30 font-normal pb-2 text-center">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {heatmapDays.map((day, di) => (
                  <tr key={day}>
                    <td className="text-white/40 pr-2 py-1">{day}</td>
                    {heatmapValues[di].map((val, hi) => (
                      <td key={hi} className="p-0.5">
                        <div
                          className="h-8 rounded-md flex items-center justify-center text-xs font-semibold transition-all hover:scale-110 cursor-pointer"
                          style={{ background: getHeatColor(val), color: Math.abs(val) > 100 ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.5)' }}
                          title={`${day} ${heatmapHours[hi]}: ₹${val}`}
                        >
                          {val > 0 ? '+' : ''}{(val/100).toFixed(1)}k
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Setup performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-premium"
        >
          <div className="text-sm font-semibold text-white mb-4">Setup Performance</div>
          <div className="space-y-3">
            {setupPerformance.map((s) => (
              <div key={s.setup} className="glass rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-white">{s.setup}</span>
                  <span className="text-xs text-emerald-400 font-bold">+₹{s.pnl.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.winRate}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                    />
                  </div>
                  <span className="text-xs text-white/50 w-12 text-right">{s.winRate}% WR</span>
                  <span className="text-xs text-white/30">{s.trades}T</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
