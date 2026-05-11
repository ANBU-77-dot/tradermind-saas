'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Globe, TrendingUp, TrendingDown, Zap, Activity, DollarSign, BarChart3, RefreshCw } from 'lucide-react'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  BarChart, Bar, Cell, LineChart, Line
} from 'recharts'

const forexPairs = [
  { pair: 'EUR/USD', price: '1.0842', change: '+0.24%', up: true, high: '1.0868', low: '1.0821', spread: '0.8' },
  { pair: 'GBP/USD', price: '1.2680', change: '-0.18%', up: false, high: '1.2712', low: '1.2658', spread: '1.2' },
  { pair: 'USD/JPY', price: '149.82', change: '+0.42%', up: true, high: '150.14', low: '149.44', spread: '0.9' },
  { pair: 'AUD/USD', price: '0.6524', change: '-0.31%', up: false, high: '0.6558', low: '0.6510', spread: '1.1' },
  { pair: 'USD/CAD', price: '1.3612', change: '+0.15%', up: true, high: '1.3634', low: '1.3588', spread: '1.0' },
  { pair: 'USD/CHF', price: '0.8924', change: '-0.08%', up: false, high: '0.8942', low: '0.8908', spread: '0.9' },
  { pair: 'NZD/USD', price: '0.5982', change: '+0.19%', up: true, high: '0.6004', low: '0.5968', spread: '1.3' },
  { pair: 'EUR/GBP', price: '0.8552', change: '+0.11%', up: true, high: '0.8568', low: '0.8538', spread: '1.0' },
  { pair: 'USD/INR', price: '84.42', change: '+0.06%', up: true, high: '84.52', low: '84.36', spread: '2.1' },
  { pair: 'EUR/JPY', price: '162.44', change: '+0.67%', up: true, high: '162.88', low: '161.92', spread: '1.4' },
]

const metals = [
  { name: 'Gold (XAU/USD)', price: '2,648.50', change: '+0.82%', up: true, unit: 'oz', icon: '🥇' },
  { name: 'Silver (XAG/USD)', price: '31.24', change: '+1.14%', up: true, unit: 'oz', icon: '🥈' },
  { name: 'Platinum', price: '968.40', change: '-0.44%', up: false, unit: 'oz', icon: '⚪' },
  { name: 'Palladium', price: '1,024.80', change: '+0.28%', up: true, unit: 'oz', icon: '🔘' },
  { name: 'Crude Oil (WTI)', price: '72.84', change: '-1.24%', up: false, unit: 'bbl', icon: '🛢️' },
  { name: 'Brent Oil', price: '76.42', change: '-0.98%', up: false, unit: 'bbl', icon: '🛢️' },
  { name: 'Natural Gas', price: '2.84', change: '+2.14%', up: true, unit: 'MMBtu', icon: '🔥' },
  { name: 'Copper', price: '4.124', change: '+0.56%', up: true, unit: 'lb', icon: '🟤' },
]

const cryptos = [
  { name: 'Bitcoin', sym: 'BTC', price: '$96,420', change: '+2.84%', up: true, mcap: '$1.9T', vol: '$48.2B' },
  { name: 'Ethereum', sym: 'ETH', price: '$3,824', change: '+1.92%', up: true, mcap: '$460B', vol: '$22.4B' },
  { name: 'Solana', sym: 'SOL', price: '$218.40', change: '+4.12%', up: true, mcap: '$102B', vol: '$8.4B' },
  { name: 'BNB', sym: 'BNB', price: '$684.20', change: '-0.84%', up: false, mcap: '$98B', vol: '$2.1B' },
  { name: 'XRP', sym: 'XRP', price: '$2.14', change: '+6.42%', up: true, mcap: '$122B', vol: '$12.8B' },
  { name: 'Cardano', sym: 'ADA', price: '$0.984', change: '+2.18%', up: true, mcap: '$34B', vol: '$1.2B' },
  { name: 'Avalanche', sym: 'AVAX', price: '$42.84', change: '-1.24%', up: false, mcap: '$18B', vol: '$0.8B' },
  { name: 'Dogecoin', sym: 'DOGE', price: '$0.3842', change: '+3.84%', up: true, mcap: '$56B', vol: '$4.2B' },
]

const btcChart = [
  { t: 'Jan', v: 42000 }, { t: 'Feb', v: 48000 }, { t: 'Mar', v: 52000 },
  { t: 'Apr', v: 44000 }, { t: 'May', v: 68000 }, { t: 'Jun', v: 62000 },
  { t: 'Jul', v: 58000 }, { t: 'Aug', v: 64000 }, { t: 'Sep', v: 72000 },
  { t: 'Oct', v: 68000 }, { t: 'Nov', v: 88000 }, { t: 'Dec', v: 96420 },
]

const goldChart = [
  { t: 'Jan', v: 2020 }, { t: 'Feb', v: 2040 }, { t: 'Mar', v: 2180 },
  { t: 'Apr', v: 2320 }, { t: 'May', v: 2380 }, { t: 'Jun', v: 2340 },
  { t: 'Jul', v: 2420 }, { t: 'Aug', v: 2480 }, { t: 'Sep', v: 2620 },
  { t: 'Oct', v: 2720 }, { t: 'Nov', v: 2680 }, { t: 'Dec', v: 2648 },
]

const cryptoPerf = [
  { sym: 'BTC', perf: 2.84 }, { sym: 'ETH', perf: 1.92 }, { sym: 'SOL', perf: 4.12 },
  { sym: 'XRP', perf: 6.42 }, { sym: 'BNB', perf: -0.84 }, { sym: 'ADA', perf: 2.18 },
  { sym: 'AVAX', perf: -1.24 }, { sym: 'DOGE', perf: 3.84 },
]

const tabs = ['All Markets', 'Forex', 'Metals', 'Crypto']

export default function GlobalMarkets() {
  const [activeTab, setActiveTab] = useState('All Markets')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Globe className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Global Markets</h2>
          </div>
          <p className="text-sm text-white/40">Forex · Metals · Crypto — Live market overview</p>
        </div>
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-semibold"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Markets Open
          </motion.div>
          <button className="w-8 h-8 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
            <RefreshCw className="w-3.5 h-3.5 text-white/50" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'glass text-white/40 hover:text-white/70 border border-white/5'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Charts row */}
      {(activeTab === 'All Markets' || activeTab === 'Crypto') && (
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card-premium">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-white/40 mb-0.5">Bitcoin (BTC/USD)</div>
                <div className="text-2xl font-bold text-white">$96,420</div>
                <div className="text-xs text-emerald-400 mt-0.5">↑ +2.84% today</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center text-lg">₿</div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={btcChart}>
                <defs>
                  <linearGradient id="btcGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="t" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(249,115,22,0.3)', borderRadius: 8, fontSize: 11 }} formatter={(v: number) => [`$${v.toLocaleString()}`, 'BTC']} />
                <Area type="monotone" dataKey="v" stroke="#f97316" strokeWidth={2} fill="url(#btcGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card-premium">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-white/40 mb-0.5">Gold (XAU/USD)</div>
                <div className="text-2xl font-bold text-white">$2,648.50</div>
                <div className="text-xs text-emerald-400 mt-0.5">↑ +0.82% today</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-yellow-500/15 flex items-center justify-center text-lg">🥇</div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={goldChart}>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="t" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 8, fontSize: 11 }} formatter={(v: number) => [`$${v.toLocaleString()}`, 'Gold']} />
                <Area type="monotone" dataKey="v" stroke="#f59e0b" strokeWidth={2} fill="url(#goldGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      )}

      {/* Crypto performance bar */}
      {(activeTab === 'All Markets' || activeTab === 'Crypto') && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card-premium">
          <div className="text-sm font-semibold text-white mb-4">Crypto 24h Performance</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={cryptoPerf} barSize={32}>
              <XAxis dataKey="sym" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 8, fontSize: 11 }} formatter={(v: number) => [`${v}%`, '24h Change']} />
              <Bar dataKey="perf" radius={[6, 6, 0, 0]}>
                {cryptoPerf.map((e, i) => <Cell key={i} fill={e.perf >= 0 ? '#10b981' : '#ef4444'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Forex table */}
      {(activeTab === 'All Markets' || activeTab === 'Forex') && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-premium p-0 overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <div className="text-sm font-semibold text-white">Forex Pairs</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] gap-2 px-6 py-2.5 text-xs font-semibold text-white/30 uppercase tracking-widest border-b border-white/5">
            <div>Pair</div><div>Price</div><div>Change</div><div>High</div><div>Low</div><div>Spread</div>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {forexPairs.map((fx, i) => (
              <motion.div
                key={fx.pair}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] gap-2 px-6 py-3.5 hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-xs font-bold text-emerald-400">
                    {fx.pair.slice(0,2)}
                  </div>
                  <span className="font-semibold text-white text-sm">{fx.pair}</span>
                </div>
                <div className="text-sm text-white font-medium flex items-center">{fx.price}</div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${fx.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {fx.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {fx.change}
                </div>
                <div className="text-sm text-white/50 flex items-center">{fx.high}</div>
                <div className="text-sm text-white/50 flex items-center">{fx.low}</div>
                <div className="text-sm text-white/40 flex items-center">{fx.spread}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Metals table */}
      {(activeTab === 'All Markets' || activeTab === 'Metals') && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card-premium p-0 overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5">
            <span className="text-base">🥇</span>
            <div className="text-sm font-semibold text-white">Metals & Commodities</div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6">
            {metals.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-4 hover:bg-white/5 transition-colors"
              >
                <div className="text-2xl mb-2">{m.icon}</div>
                <div className="text-xs text-white/40 mb-1 truncate">{m.name}</div>
                <div className="text-base font-bold text-white">${m.price}</div>
                <div className={`text-xs font-semibold mt-1 flex items-center gap-1 ${m.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {m.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {m.change}
                </div>
                <div className="text-[10px] text-white/25 mt-0.5">per {m.unit}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Crypto table */}
      {(activeTab === 'All Markets' || activeTab === 'Crypto') && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card-premium p-0 overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5">
            <Activity className="w-4 h-4 text-orange-400" />
            <div className="text-sm font-semibold text-white">Cryptocurrency</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-2 px-6 py-2.5 text-xs font-semibold text-white/30 uppercase tracking-widest border-b border-white/5">
            <div>Asset</div><div>Price</div><div>24h</div><div>Market Cap</div><div>Volume</div>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {cryptos.map((c, i) => (
              <motion.div
                key={c.sym}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-2 px-6 py-3.5 hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-500/15 flex items-center justify-center text-xs font-bold text-orange-400">
                    {c.sym.slice(0,2)}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{c.name}</div>
                    <div className="text-xs text-white/30">{c.sym}</div>
                  </div>
                </div>
                <div className="text-sm text-white font-medium flex items-center">{c.price}</div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${c.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {c.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {c.change}
                </div>
                <div className="text-sm text-white/50 flex items-center">{c.mcap}</div>
                <div className="text-sm text-white/40 flex items-center">{c.vol}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
