'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Activity, BarChart3, RefreshCw, Zap } from 'lucide-react'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, Tooltip,
  BarChart, Bar, Cell
} from 'recharts'

const indices = [
  { name: 'NIFTY 50', price: '24,832.15', change: '+1.24%', up: true, high: '24,912', low: '24,680', prev: '24,527' },
  { name: 'BANKNIFTY', price: '52,140.80', change: '+0.87%', up: true, high: '52,380', low: '51,820', prev: '51,694' },
  { name: 'SENSEX', price: '81,524.60', change: '+0.94%', up: true, high: '81,820', low: '80,980', prev: '80,765' },
  { name: 'FINNIFTY', price: '23,842.40', change: '+0.62%', up: true, high: '23,920', low: '23,680', prev: '23,695' },
  { name: 'MIDCPNIFTY', price: '12,284.30', change: '-0.18%', up: false, high: '12,340', low: '12,220', prev: '12,306' },
  { name: 'NIFTY IT', price: '42,184.60', change: '+2.14%', up: true, high: '42,480', low: '41,820', prev: '41,302' },
]

const topGainers = [
  { sym: 'ADANIENT', price: '3,241.20', change: '+3.45%', vol: '12.4M' },
  { sym: 'INFY', price: '1,834.90', change: '+2.14%', vol: '8.2M' },
  { sym: 'TCS', price: '4,102.45', change: '+2.08%', vol: '6.8M' },
  { sym: 'WIPRO', price: '548.75', change: '+1.92%', vol: '14.2M' },
  { sym: 'HCLTECH', price: '1,842.30', change: '+1.84%', vol: '5.4M' },
]

const topLosers = [
  { sym: 'HDFC BANK', price: '1,672.30', change: '-0.56%', vol: '18.4M' },
  { sym: 'RELIANCE', price: '2,948.60', change: '-0.32%', vol: '9.8M' },
  { sym: 'BAJFINANCE', price: '7,124.80', change: '-0.28%', vol: '4.2M' },
  { sym: 'MARUTI', price: '11,284.40', change: '-0.24%', vol: '2.1M' },
  { sym: 'TITAN', price: '3,284.60', change: '-0.18%', vol: '3.4M' },
]

const fnoData = [
  { sym: 'BANKNIFTY', type: 'CE', strike: '52000', expiry: '26 Dec', ltp: '284.50', oi: '12.4L', chg: '+18.4%', up: true },
  { sym: 'NIFTY', type: 'PE', strike: '24500', expiry: '26 Dec', ltp: '142.80', oi: '18.2L', chg: '-12.4%', up: false },
  { sym: 'BANKNIFTY', type: 'PE', strike: '51500', expiry: '26 Dec', ltp: '198.40', oi: '8.4L', chg: '+8.2%', up: true },
  { sym: 'NIFTY', type: 'CE', strike: '25000', expiry: '26 Dec', ltp: '84.20', oi: '22.4L', chg: '+24.8%', up: true },
  { sym: 'RELIANCE', type: 'CE', strike: '3000', expiry: '26 Dec', ltp: '42.80', oi: '4.2L', chg: '-8.4%', up: false },
  { sym: 'TCS', type: 'CE', strike: '4200', expiry: '26 Dec', ltp: '28.40', oi: '2.8L', chg: '+14.2%', up: true },
]

const niftyChart = [
  { t: '9:15', v: 24527 }, { t: '9:30', v: 24612 }, { t: '10:00', v: 24680 },
  { t: '10:30', v: 24720 }, { t: '11:00', v: 24784 }, { t: '11:30', v: 24760 },
  { t: '12:00', v: 24812 }, { t: '12:30', v: 24796 }, { t: '13:00', v: 24820 },
  { t: '13:30', v: 24808 }, { t: '14:00', v: 24832 }, { t: '14:30', v: 24912 },
  { t: '15:00', v: 24832 },
]

const sectorPerf = [
  { sector: 'IT', perf: 2.14 }, { sector: 'Pharma', perf: 1.42 }, { sector: 'Auto', perf: 0.84 },
  { sector: 'FMCG', perf: 0.42 }, { sector: 'Metal', perf: -0.28 }, { sector: 'Realty', perf: -0.84 },
  { sector: 'Energy', perf: -1.24 }, { sector: 'Bank', perf: 0.62 },
]

const tabs = ['Overview', 'Indices', 'F&O', 'Top Movers']

export default function IndianMarket() {
  const [activeTab, setActiveTab] = useState('Overview')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🇮🇳</span>
            <h2 className="text-xl font-bold text-white">Indian Market</h2>
          </div>
          <p className="text-sm text-white/40">NSE · BSE · F&O — Live market data</p>
        </div>
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-semibold"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            NSE Open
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
                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                : 'glass text-white/40 hover:text-white/70 border border-white/5'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* NIFTY chart */}
      {(activeTab === 'Overview' || activeTab === 'Indices') && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card-premium">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs text-white/40 mb-0.5">NIFTY 50 — Today</div>
              <div className="text-2xl font-bold text-white">24,832.15</div>
              <div className="text-xs text-emerald-400 mt-0.5">↑ +305.15 (+1.24%) today</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-white/30">Prev Close: 24,527.00</div>
              <div className="text-xs text-white/30 mt-0.5">52W High: 26,277 · Low: 19,281</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={niftyChart}>
              <defs>
                <linearGradient id="niftyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 8, fontSize: 11 }} formatter={(v: number) => [v.toLocaleString('en-IN'), 'NIFTY']} />
              <Area type="monotone" dataKey="v" stroke="#10b981" strokeWidth={2.5} fill="url(#niftyGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Sector performance */}
      {(activeTab === 'Overview') && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card-premium">
          <div className="text-sm font-semibold text-white mb-4">Sector Performance</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={sectorPerf} barSize={28}>
              <XAxis dataKey="sector" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(10,10,10,0.95)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 8, fontSize: 11 }} formatter={(v: number) => [`${v}%`, 'Change']} />
              <Bar dataKey="perf" radius={[6, 6, 0, 0]}>
                {sectorPerf.map((e, i) => <Cell key={i} fill={e.perf >= 0 ? '#10b981' : '#ef4444'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Indices grid */}
      {(activeTab === 'Overview' || activeTab === 'Indices') && (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {indices.map((idx, i) => (
            <motion.div
              key={idx.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card-premium py-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="text-xs text-white/40 font-medium">{idx.name}</div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${idx.up ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>
                  {idx.change}
                </span>
              </div>
              <div className="text-xl font-bold text-white mb-2">{idx.price}</div>
              <div className="flex justify-between text-[10px] text-white/30">
                <span>H: {idx.high}</span>
                <span>L: {idx.low}</span>
                <span>P: {idx.prev}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* F&O table */}
      {(activeTab === 'Overview' || activeTab === 'F&O') && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-premium p-0 overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5">
            <Zap className="w-4 h-4 text-purple-400" />
            <div className="text-sm font-semibold text-white">F&O — Active Contracts</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] gap-2 px-6 py-2.5 text-xs font-semibold text-white/30 uppercase tracking-widest border-b border-white/5">
            <div>Symbol</div><div>Type</div><div>Strike</div><div>LTP</div><div>OI</div><div>Change</div>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {fnoData.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] gap-2 px-6 py-3.5 hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-purple-500/15 flex items-center justify-center text-xs font-bold text-purple-400">
                    {f.sym.slice(0,2)}
                  </div>
                  <span className="font-semibold text-white text-sm">{f.sym}</span>
                </div>
                <div className={`flex items-center text-xs font-bold px-2 py-0.5 rounded-md w-fit ${f.type === 'CE' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>
                  {f.type}
                </div>
                <div className="text-sm text-white/70 flex items-center">{f.strike}</div>
                <div className="text-sm text-white font-semibold flex items-center">₹{f.ltp}</div>
                <div className="text-sm text-white/50 flex items-center">{f.oi}</div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${f.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {f.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {f.chg}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Top movers */}
      {(activeTab === 'Overview' || activeTab === 'Top Movers') && (
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card-premium p-0 overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <div className="text-sm font-semibold text-white">Top Gainers</div>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {topGainers.map((s, i) => (
                <div key={s.sym} className="flex items-center justify-between px-5 py-3 hover:bg-white/[0.03] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center text-xs font-bold text-emerald-400">
                      {s.sym.slice(0,2)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{s.sym}</div>
                      <div className="text-xs text-white/30">Vol: {s.vol}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-white">₹{s.price}</div>
                    <div className="text-xs text-emerald-400 font-bold">{s.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card-premium p-0 overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5">
              <TrendingDown className="w-4 h-4 text-red-400" />
              <div className="text-sm font-semibold text-white">Top Losers</div>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {topLosers.map((s, i) => (
                <div key={s.sym} className="flex items-center justify-between px-5 py-3 hover:bg-white/[0.03] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-red-500/15 flex items-center justify-center text-xs font-bold text-red-400">
                      {s.sym.slice(0,2)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{s.sym}</div>
                      <div className="text-xs text-white/30">Vol: {s.vol}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-white">₹{s.price}</div>
                    <div className="text-xs text-red-400 font-bold">{s.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
