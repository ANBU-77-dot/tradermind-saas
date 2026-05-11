'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp, TrendingDown, DollarSign, Briefcase,
  PieChart as PieIcon, BarChart3, Globe, Flag
} from 'lucide-react'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  AreaChart, Area, XAxis, YAxis, BarChart, Bar
} from 'recharts'

const globalHoldings = [
  { symbol: 'BTC/USDT',  category: 'Crypto',  qty: 0.42,  avgPrice: 58200,  ltp: 96800,  value: 40656, pnl: 16212, pnlPct: 66.4, color: '#f59e0b' },
  { symbol: 'ETH/USDT',  category: 'Crypto',  qty: 2.1,   avgPrice: 2840,   ltp: 3820,   value: 8022,  pnl: 2058,  pnlPct: 34.5, color: '#6366f1' },
  { symbol: 'XAUUSD',    category: 'Metal',   qty: 3,     avgPrice: 2420,   ltp: 2672,   value: 8016,  pnl: 756,   pnlPct: 10.4, color: '#eab308' },
  { symbol: 'EUR/USD',   category: 'Forex',   qty: 10000, avgPrice: 1.0820, ltp: 1.0542, value: 10542, pnl: -278,  pnlPct: -2.6, color: '#3b82f6' },
  { symbol: 'SOL/USDT',  category: 'Crypto',  qty: 18,    avgPrice: 142,    ltp: 218,    value: 3924,  pnl: 1368,  pnlPct: 53.5, color: '#8b5cf6' },
  { symbol: 'GBP/USD',   category: 'Forex',   qty: 5000,  avgPrice: 1.2820, ltp: 1.2680, value: 6340,  pnl: -700,  pnlPct: -9.9, color: '#10b981' },
]

const indianHoldings = [
  { symbol: 'RELIANCE',  category: 'Stock',  qty: 50,  avgPrice: 2680, ltp: 2948, value: 147400, pnl: 13400, pnlPct: 10.0, color: '#3b82f6' },
  { symbol: 'TCS',       category: 'Stock',  qty: 30,  avgPrice: 3820, ltp: 4102, value: 123060, pnl: 8460,  pnlPct: 7.4,  color: '#8b5cf6' },
  { symbol: 'HDFCBANK',  category: 'Stock',  qty: 80,  avgPrice: 1580, ltp: 1672, value: 133760, pnl: 7360,  pnlPct: 5.8,  color: '#10b981' },
  { symbol: 'INFY',      category: 'Stock',  qty: 100, avgPrice: 1720, ltp: 1835, value: 183500, pnl: 11500, pnlPct: 6.7,  color: '#f59e0b' },
  { symbol: 'BANKNIFTY', category: 'F&O',    qty: 15,  avgPrice: 50200,ltp: 52140,value: 782100, pnl: 29100, pnlPct: 3.9,  color: '#ef4444' },
  { symbol: 'NIFTY 50',  category: 'F&O',    qty: 25,  avgPrice: 23800,ltp: 24832,value: 620800, pnl: 25800, pnlPct: 4.3,  color: '#6366f1' },
]

const equityCurve = [
  { d: 'Jan', global: 62000, indian: 820000 },
  { d: 'Feb', global: 58000, indian: 840000 },
  { d: 'Mar', global: 71000, indian: 890000 },
  { d: 'Apr', global: 68000, indian: 920000 },
  { d: 'May', global: 82000, indian: 960000 },
  { d: 'Jun', global: 77000, indian: 1010000 },
  { d: 'Jul', global: 95000, indian: 1080000 },
]

function HoldingRow({ h, currency }: { h: typeof globalHoldings[0]; currency: string }) {
  const isUp = h.pnl >= 0
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center justify-between glass rounded-xl px-4 py-3 hover:bg-white/5 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
          style={{ background: h.color + '20', color: h.color }}>
          {h.symbol.slice(0, 2)}
        </div>
        <div>
          <div className="font-semibold text-white text-sm">{h.symbol}</div>
          <div className="text-xs text-white/30">{h.category} · Qty: {h.qty}</div>
        </div>
      </div>
      <div className="hidden md:flex flex-col items-end">
        <div className="text-xs text-white/40">Avg: {h.avgPrice}</div>
        <div className="text-xs text-white/60">LTP: {h.ltp}</div>
      </div>
      <div className="flex flex-col items-end">
        <div className="text-sm font-bold text-white">{currency}{h.value.toLocaleString()}</div>
        <div className={`text-xs font-semibold flex items-center gap-0.5 ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
          {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {isUp ? '+' : ''}{currency}{Math.abs(h.pnl).toLocaleString()} ({h.pnlPct.toFixed(1)}%)
        </div>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const [tab, setTab] = useState<'global' | 'indian'>('global')

  const holdings = tab === 'global' ? globalHoldings : indianHoldings
  const currency = tab === 'global' ? '$' : '₹'

  const totalValue = holdings.reduce((s, h) => s + h.value, 0)
  const totalPnl = holdings.reduce((s, h) => s + h.pnl, 0)
  const totalPnlPct = ((totalPnl / (totalValue - totalPnl)) * 100).toFixed(1)

  const pieData = holdings.map(h => ({ name: h.symbol, value: h.value, color: h.color }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Portfolio</h2>
          <p className="text-sm text-white/40">Track your open positions across all markets</p>
        </div>

        {/* Market toggle */}
        <div className="flex items-center glass rounded-xl p-1 gap-1">
          <button
            onClick={() => setTab('global')}
            aria-pressed={tab === 'global'}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${tab === 'global' ? 'bg-purple-500/20 text-purple-400' : 'text-white/40 hover:text-white/70'}`}
          >
            <Globe className="w-4 h-4" /> Global
          </button>
          <button
            onClick={() => setTab('indian')}
            aria-pressed={tab === 'indian'}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${tab === 'indian' ? 'bg-purple-500/20 text-purple-400' : 'text-white/40 hover:text-white/70'}`}
          >
            <Flag className="w-4 h-4" /> Indian
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Portfolio Value', value: `${currency}${totalValue.toLocaleString()}`, icon: Briefcase, color: 'text-white' },
          { label: 'Total P&L', value: `${totalPnl >= 0 ? '+' : ''}${currency}${Math.abs(totalPnl).toLocaleString()}`, icon: DollarSign, color: totalPnl >= 0 ? 'text-emerald-400' : 'text-red-400' },
          { label: 'Return %', value: `${Number(totalPnlPct) >= 0 ? '+' : ''}${totalPnlPct}%`, icon: TrendingUp, color: Number(totalPnlPct) >= 0 ? 'text-emerald-400' : 'text-red-400' },
          { label: 'Positions', value: String(holdings.length), icon: BarChart3, color: 'text-blue-400' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="card-premium"
          >
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center mb-3">
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-white/40 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Allocation pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-premium"
        >
          <div className="flex items-center gap-2 mb-4">
            <PieIcon className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-white">Allocation</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={0}>
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 8, fontSize: 11 }}
                formatter={(v: number) => [`${currency}${v.toLocaleString()}`, 'Value']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {pieData.slice(0, 4).map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
                  <span className="text-xs text-white/50 truncate max-w-[80px]">{d.name}</span>
                </div>
                <span className="text-xs text-white/70 font-medium">{((d.value / totalValue) * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Equity curve */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 card-premium"
        >
          <div className="text-sm font-semibold text-white mb-4">Portfolio Growth</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={equityCurve}>
              <defs>
                <linearGradient id="portGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="d" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false}
                tickFormatter={v => tab === 'global' ? `$${(v/1000).toFixed(0)}k` : `₹${(v/100000).toFixed(1)}L`} />
              <Tooltip
                contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 8, fontSize: 12 }}
                formatter={(v: number) => [`${currency}${v.toLocaleString()}`, tab === 'global' ? 'Global' : 'Indian']}
              />
              <Area type="monotone" dataKey={tab === 'global' ? 'global' : 'indian'} stroke="#a855f7" strokeWidth={2} fill="url(#portGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Holdings list */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card-premium"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold text-white">
            {tab === 'global' ? 'Global Holdings (USD)' : 'Indian Holdings (INR)'}
          </div>
          <span className="text-xs text-white/30">{holdings.length} positions</span>
        </div>
        <div className="space-y-2">
          {holdings.map((h, i) => (
            <HoldingRow key={h.symbol} h={h} currency={currency} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
