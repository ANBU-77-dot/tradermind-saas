'use client'
import { motion } from 'framer-motion'
import {
  TrendingUp, TrendingDown, DollarSign, Target, Brain,
  AlertCircle, CheckCircle, Clock, Zap, ArrowUpRight
} from 'lucide-react'
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, XAxis,
  BarChart, Bar, Cell, PieChart, Pie,
  LineChart, Line
} from 'recharts'

const plData = [
  { date: '1', value: 2400 }, { date: '2', value: 1800 }, { date: '3', value: 3200 },
  { date: '4', value: 2800 }, { date: '5', value: 4100 }, { date: '6', value: 3600 },
  { date: '7', value: 5200 }, { date: '8', value: 4800 }, { date: '9', value: 6100 },
  { date: '10', value: 5500 }, { date: '11', value: 7200 }, { date: '12', value: 6800 },
  { date: '13', value: 8400 }, { date: '14', value: 7900 }, { date: '15', value: 9600 },
]

const winLossData = [
  { name: 'Wins', value: 72, color: '#10b981' },
  { name: 'Losses', value: 28, color: '#ef4444' },
]

const weeklyData = [
  { day: 'Mon', pnl: 2400 }, { day: 'Tue', pnl: -800 }, { day: 'Wed', pnl: 3200 },
  { day: 'Thu', pnl: 1800 }, { day: 'Fri', pnl: 4200 },
]

const heatmapData = [
  { hour: '9', Mon: 120, Tue: -40, Wed: 200, Thu: 80, Fri: 180 },
  { hour: '10', Mon: 240, Tue: 160, Wed: -60, Thu: 220, Fri: 280 },
  { hour: '11', Mon: 180, Tue: 240, Wed: 320, Thu: 140, Fri: 200 },
  { hour: '12', Mon: -80, Tue: 120, Wed: 180, Thu: 240, Fri: 160 },
  { hour: '13', Mon: 200, Tue: 280, Wed: 240, Thu: 320, Fri: 380 },
  { hour: '14', Mon: 160, Tue: 200, Wed: 140, Thu: 180, Fri: 240 },
  { hour: '15', Mon: 280, Tue: 320, Wed: 280, Thu: 360, Fri: 420 },
]

const recentTrades = [
  { symbol: 'RELIANCE', type: 'LONG', entry: 2948.60, exit: 2965.40, pnl: 1680, status: 'win', time: '2h ago' },
  { symbol: 'TCS', type: 'SHORT', entry: 4102.45, exit: 4095.20, pnl: 725, status: 'win', time: '4h ago' },
  { symbol: 'HDFC', type: 'LONG', entry: 1672.30, exit: 1668.50, pnl: -380, status: 'loss', time: '5h ago' },
  { symbol: 'INFY', type: 'LONG', entry: 1834.90, exit: 1842.60, pnl: 770, status: 'win', time: '1d ago' },
]

const aiInsights = [
  { type: 'success', text: 'Your win rate improved by 8% this week. Great discipline!' },
  { type: 'warning', text: 'You tend to exit winners too early on Tuesdays. Consider trailing stops.' },
  { type: 'info', text: 'Best performance between 10-11 AM. Focus your energy there.' },
]

const stats = [
  { label: 'Total P&L', value: '₹1,04,280', change: '+24.6%', up: true, icon: DollarSign, color: 'emerald' },
  { label: 'Win Rate', value: '72%', change: '+8%', up: true, icon: Target, color: 'blue' },
  { label: 'Avg RR', value: '2.4x', change: '+0.3x', up: true, icon: TrendingUp, color: 'purple' },
  { label: 'Total Trades', value: '148', change: '+12', up: true, icon: Clock, color: 'orange' },
]

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  emerald: { bg: 'from-emerald-500/20 to-emerald-500/5', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  blue: { bg: 'from-blue-500/20 to-blue-500/5', text: 'text-blue-400', border: 'border-blue-500/20' },
  purple: { bg: 'from-purple-500/20 to-purple-500/5', text: 'text-purple-400', border: 'border-purple-500/20' },
  orange: { bg: 'from-orange-500/20 to-orange-500/5', text: 'text-orange-400', border: 'border-orange-500/20' },
}

export default function Overview({ onLogTrade }: { onLogTrade?: () => void }) {
  return (
    <div className="space-y-6">
      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const c = colorMap[stat.color]
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-premium"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${c.text}`} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-semibold ${stat.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-white/40">{stat.label}</div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main P&L chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-2 card-premium"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm text-white/40 mb-1">Portfolio P&L</div>
              <div className="text-3xl font-bold text-emerald-400">+₹1,04,280</div>
              <div className="text-xs text-emerald-400/70 mt-0.5">↑ 24.6% this month</div>
            </div>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y'].map((t) => (
                <button
                  key={t}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-all ${
                    t === '1M' ? 'bg-purple-500/20 text-purple-400' : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={plData}>
              <defs>
                <linearGradient id="plGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
                itemStyle={{ color: '#10b981' }}
              />
              <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} fill="url(#plGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Win/Loss pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="card-premium"
        >
          <div className="text-sm text-white/40 mb-4">Win/Loss Ratio</div>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={winLossData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={0}>
                  {winLossData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {winLossData.map((d) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: d.color }} />
                  <span className="text-sm text-white/60">{d.name}</span>
                </div>
                <span className="text-sm font-bold text-white">{d.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly P&L */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="card-premium"
        >
          <div className="text-sm text-white/40 mb-4">This Week</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="pnl" radius={[6, 6, 0, 0]}>
                {weeklyData.map((entry, i) => (
                  <Cell key={i} fill={entry.pnl > 0 ? '#10b981' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="lg:col-span-2 card-premium border-purple-500/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Brain className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-sm font-semibold text-white">AI Insights</div>
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="ml-auto text-xs text-purple-400 flex items-center gap-1"
            >
              <Zap className="w-3 h-3" /> Live
            </motion.div>
          </div>
          <div className="space-y-3">
            {aiInsights.map((insight, i) => (
              <div key={i} className="flex gap-3 glass rounded-xl p-3">
                {insight.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                {insight.type === 'warning' && <AlertCircle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />}
                {insight.type === 'info' && <Brain className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />}
                <p className="text-sm text-white/70">{insight.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent trades */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="card-premium"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold text-white">Recent Trades</div>
          <button onClick={onLogTrade} className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1">
            + Log Trade <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-2">
          {recentTrades.map((trade, i) => (
            <div key={i} className="glass rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`px-2 py-1 rounded-md text-xs font-semibold ${trade.type === 'LONG' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                  {trade.type}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{trade.symbol}</div>
                  <div className="text-xs text-white/40">
                    {trade.entry} → {trade.exit}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className={`font-bold text-sm ${trade.status === 'win' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {trade.pnl > 0 ? '+' : ''}₹{trade.pnl}
                  </div>
                  <div className="text-xs text-white/30">{trade.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
