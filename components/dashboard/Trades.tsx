'use client'
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Filter, Plus, TrendingUp, TrendingDown,
  ChevronDown, X, ArrowUpRight, ArrowDownRight, Clock,
  Target, Shield, Brain, FileText, Tag, Globe, MapPin
} from 'lucide-react'
import { SAMPLE_TRADES, type Trade } from '@/lib/tradeData'
import { CATEGORIES, ALL_INSTRUMENTS, SETUPS } from '@/lib/marketData'

const INDIAN_MARKETS = ['Indian Index', 'Indian Stock']
const GLOBAL_MARKETS = ['Forex', 'Metals/Commodities', 'Crypto']

function formatCurrency(val: number, category: string) {
  const abs = Math.abs(val)
  const isIndian = INDIAN_MARKETS.includes(category)
  
  if (isIndian) {
    const str = abs >= 100000 ? `₹${(abs / 100000).toFixed(2)}L` : `₹${abs.toLocaleString('en-IN')}`
    return val >= 0 ? `+${str}` : `-${str}`
  } else {
    const str = abs >= 1000 ? `$${(abs / 1000).toFixed(2)}K` : `$${abs.toFixed(2)}`
    return val >= 0 ? `+${str}` : `-${str}`
  }
}

function RRBadge({ rr }: { rr: number }) {
  const color = rr >= 2 ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    : rr >= 1 ? 'text-blue-400 bg-blue-500/10 border-blue-500/20'
    : 'text-red-400 bg-red-500/10 border-red-500/20'
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${color}`}>
      {rr.toFixed(1)}R
    </span>
  )
}

function StatusBadge({ status }: { status: Trade['status'] }) {
  const map = {
    WIN:       'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    LOSS:      'text-red-400 bg-red-500/10 border-red-500/20',
    BREAKEVEN: 'text-white/50 bg-white/5 border-white/10',
    OPEN:      'text-blue-400 bg-blue-500/10 border-blue-500/20',
  }
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${map[status]}`}>
      {status}
    </span>
  )
}

function TradeDetailModal({ trade, onClose }: { trade: Trade; onClose: () => void }) {
  const isWin = trade.status === 'WIN'
  const isLoss = trade.status === 'LOSS'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 24 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="glass-strong rounded-3xl p-6 w-full max-w-lg border border-white/10 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${trade.direction === 'LONG' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                {trade.direction}
              </span>
              <span className="text-xs text-white/40 glass px-2 py-0.5 rounded-md">{trade.category}</span>
              <StatusBadge status={trade.status} />
            </div>
            <div className="text-2xl font-bold text-white mt-1">{trade.symbol}</div>
            <div className="text-sm text-white/40">{trade.date} · {trade.time} · {trade.duration}</div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close trade detail"
            className="w-8 h-8 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-4 h-4 text-white/60" />
          </button>
        </div>

        {/* P&L Hero */}
        <div className={`rounded-2xl p-5 mb-6 ${isWin ? 'bg-emerald-500/10 border border-emerald-500/20' : isLoss ? 'bg-red-500/10 border border-red-500/20' : 'bg-white/5 border border-white/10'}`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-white/40 mb-1">Net P&L</div>
              <div className={`text-3xl font-bold ${isWin ? 'text-emerald-400' : isLoss ? 'text-red-400' : 'text-white/60'}`}>
                {formatCurrency(trade.netPnl, trade.category)}
              </div>
              <div className="text-xs text-white/40 mt-1">Gross: {formatCurrency(trade.pnl, trade.category)} · Charges: {formatCurrency(trade.charges, trade.category)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-white/40 mb-1">P&L %</div>
              <div className={`text-xl font-bold ${isWin ? 'text-emerald-400' : isLoss ? 'text-red-400' : 'text-white/60'}`}>
                {trade.pnlPercent > 0 ? '+' : ''}{trade.pnlPercent.toFixed(2)}%
              </div>
            </div>
          </div>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Actual R:R', value: <RRBadge rr={trade.rr} />, icon: Target },
            { label: 'Planned R:R', value: `${trade.plannedRR}R`, icon: Shield },
            { label: 'Duration', value: trade.duration, icon: Clock },
          ].map((m) => (
            <div key={m.label} className="glass rounded-xl p-3 text-center">
              <m.icon className="w-4 h-4 text-white/30 mx-auto mb-1" />
              <div className="text-sm font-bold text-white">{m.value}</div>
              <div className="text-xs text-white/40">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Trade details */}
        <div className="space-y-2 mb-6">
          <div className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Trade Details</div>
          {[
            { label: 'Entry Price', value: trade.entry },
            { label: 'Exit Price', value: trade.exit ?? 'Still Open' },
            { label: 'Stop Loss', value: trade.sl },
            { label: 'Target', value: trade.target },
            { label: 'Quantity', value: trade.qty },
          ].map((d) => (
            <div key={d.label} className="flex justify-between items-center glass rounded-xl px-4 py-2.5">
              <span className="text-sm text-white/50">{d.label}</span>
              <span className="text-sm font-semibold text-white">{d.value}</span>
            </div>
          ))}
        </div>

        {/* Psychology */}
        <div className="space-y-3 mb-6">
          <div className="text-xs font-semibold text-white/40 uppercase tracking-widest">Psychology</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="glass rounded-xl p-3">
              <div className="text-xs text-white/40 mb-1">Emotion</div>
              <div className="text-sm font-semibold text-white">{trade.emotion}</div>
            </div>
            <div className="glass rounded-xl p-3">
              <div className="text-xs text-white/40 mb-1">Mistake</div>
              <div className={`text-sm font-semibold ${trade.mistake === 'None' ? 'text-emerald-400' : 'text-orange-400'}`}>
                {trade.mistake}
              </div>
            </div>
          </div>
        </div>

        {/* Setup & Tags */}
        <div className="space-y-3 mb-6">
          <div className="text-xs font-semibold text-white/40 uppercase tracking-widest">Setup & Tags</div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-400 border border-purple-500/20">
              {trade.setup}
            </span>
            {trade.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full text-xs text-white/50 glass border border-white/5">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Notes */}
        {trade.notes && (
          <div className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-3.5 h-3.5 text-white/40" />
              <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Journal Notes</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">{trade.notes}</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

const STATUS_OPTIONS = ['All', 'WIN', 'LOSS', 'BREAKEVEN', 'OPEN']
const DIRECTION_OPTIONS = ['All', 'LONG', 'SHORT']

export default function Trades({ onLogTrade }: { onLogTrade?: () => void }) {
  const [marketTab, setMarketTab] = useState<'indian' | 'global'>('indian')
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [directionFilter, setDirectionFilter] = useState('All')
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState<'date' | 'pnl' | 'rr'>('date')
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc')

  const marketCategories = marketTab === 'indian' ? INDIAN_MARKETS : GLOBAL_MARKETS

  const filtered = useMemo(() => {
    let list = SAMPLE_TRADES.filter(t => marketCategories.includes(t.category))
    
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(t =>
        t.symbol.toLowerCase().includes(q) ||
        t.setup.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      )
    }
    if (categoryFilter !== 'All') list = list.filter(t => t.category === categoryFilter)
    if (statusFilter !== 'All') list = list.filter(t => t.status === statusFilter)
    if (directionFilter !== 'All') list = list.filter(t => t.direction === directionFilter)

    list.sort((a, b) => {
      let diff = 0
      if (sortBy === 'date') diff = a.date.localeCompare(b.date)
      else if (sortBy === 'pnl') diff = a.netPnl - b.netPnl
      else if (sortBy === 'rr') diff = a.rr - b.rr
      return sortDir === 'desc' ? -diff : diff
    })
    return list
  }, [search, categoryFilter, statusFilter, directionFilter, sortBy, sortDir, marketTab, marketCategories])

  const totalPnl = filtered.reduce((s, t) => s + t.netPnl, 0)
  const wins = filtered.filter(t => t.status === 'WIN').length
  const losses = filtered.filter(t => t.status === 'LOSS').length
  const avgRR = filtered.length ? (filtered.reduce((s, t) => s + t.rr, 0) / filtered.length) : 0
  const winRate = filtered.length ? Math.round((wins / filtered.length) * 100) : 0

  const toggleSort = (col: 'date' | 'pnl' | 'rr') => {
    if (sortBy === col) setSortDir(d => d === 'desc' ? 'asc' : 'desc')
    else { setSortBy(col); setSortDir('desc') }
  }

  const availableCategories = ['All', ...marketCategories]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Trade Log</h2>
          <p className="text-sm text-white/40">Separate tracking for Indian & Global markets</p>
        </div>
        <button
          onClick={onLogTrade}
          aria-label="Log a new trade"
          className="btn-primary text-xs px-4 py-2"
        >
          <Plus className="w-3.5 h-3.5" /> Log Trade
        </button>
      </div>

      {/* Market Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => { setMarketTab('indian'); setCategoryFilter('All') }}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
            marketTab === 'indian'
              ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-white border border-purple-500/30'
              : 'glass text-white/50 hover:text-white/80 border border-white/5'
          }`}
        >
          <MapPin className="w-4 h-4" />
          Indian Markets
        </button>
        <button
          onClick={() => { setMarketTab('global'); setCategoryFilter('All') }}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
            marketTab === 'global'
              ? 'bg-gradient-to-r from-emerald-500/20 to-blue-500/20 text-white border border-emerald-500/30'
              : 'glass text-white/50 hover:text-white/80 border border-white/5'
          }`}
        >
          <Globe className="w-4 h-4" />
          Global Markets
        </button>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Total P&L', value: formatCurrency(totalPnl, filtered[0]?.category || 'Indian Index'), color: totalPnl >= 0 ? 'text-emerald-400' : 'text-red-400' },
          { label: 'Trades', value: String(filtered.length), color: 'text-white' },
          { label: 'Win Rate', value: `${winRate}%`, color: 'text-blue-400' },
          { label: 'Avg R:R', value: `${avgRR.toFixed(1)}R`, color: 'text-purple-400' },
          { label: 'W / L', value: `${wins} / ${losses}`, color: 'text-white' },
        ].map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-premium py-3 text-center"
          >
            <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-white/40">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3">
        <div className="flex gap-3 flex-wrap">
          {/* Search */}
          <div className="flex items-center gap-2 glass rounded-xl px-4 py-2.5 flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-white/30 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search symbol, setup, market..."
              aria-label="Search trades"
              className="bg-transparent text-sm text-white/70 placeholder-white/30 outline-none w-full"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="text-white/30 hover:text-white/60 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            aria-label="Toggle filters"
            aria-expanded={showFilters}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${showFilters ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'glass text-white/60 hover:text-white'}`}
          >
            <Filter className="w-4 h-4" />
            Filters
            {(categoryFilter !== 'All' || statusFilter !== 'All' || directionFilter !== 'All') && (
              <span className="w-2 h-2 rounded-full bg-purple-400" />
            )}
          </button>
        </div>

        {/* Filter pills */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="glass rounded-2xl p-4 space-y-4">
                {/* Category */}
                <div>
                  <div className="text-xs text-white/40 mb-2 font-semibold uppercase tracking-widest">Market Type</div>
                  <div className="flex flex-wrap gap-2">
                    {availableCategories.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCategoryFilter(c)}
                        aria-pressed={categoryFilter === c}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${categoryFilter === c ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'glass text-white/40 hover:text-white/70 border border-white/5'}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div>
                  <div className="text-xs text-white/40 mb-2 font-semibold uppercase tracking-widest">Status</div>
                  <div className="flex flex-wrap gap-2">
                    {STATUS_OPTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => setStatusFilter(s)}
                        aria-pressed={statusFilter === s}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${statusFilter === s ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'glass text-white/40 hover:text-white/70 border border-white/5'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Direction */}
                <div>
                  <div className="text-xs text-white/40 mb-2 font-semibold uppercase tracking-widest">Direction</div>
                  <div className="flex flex-wrap gap-2">
                    {DIRECTION_OPTIONS.map((d) => (
                      <button
                        key={d}
                        onClick={() => setDirectionFilter(d)}
                        aria-pressed={directionFilter === d}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${directionFilter === d ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'glass text-white/40 hover:text-white/70 border border-white/5'}`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reset */}
                {(categoryFilter !== 'All' || statusFilter !== 'All' || directionFilter !== 'All') && (
                  <button
                    onClick={() => { setCategoryFilter('All'); setStatusFilter('All'); setDirectionFilter('All') }}
                    aria-label="Reset all filters"
                    className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1"
                  >
                    <X className="w-3 h-3" /> Reset filters
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Trade table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-premium overflow-hidden p-0"
      >
        {/* Table header */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-2 px-4 py-3 border-b border-white/5 text-xs font-semibold text-white/30 uppercase tracking-widest">
          <div>Symbol</div>
          <button
            onClick={() => toggleSort('date')}
            aria-label="Sort by date"
            className="flex items-center gap-1 hover:text-white/60 transition-colors text-left"
          >
            Date {sortBy === 'date' && <ChevronDown className={`w-3 h-3 transition-transform ${sortDir === 'asc' ? 'rotate-180' : ''}`} />}
          </button>
          <div>Direction</div>
          <button
            onClick={() => toggleSort('rr')}
            aria-label="Sort by R:R"
            className="flex items-center gap-1 hover:text-white/60 transition-colors text-left"
          >
            R:R {sortBy === 'rr' && <ChevronDown className={`w-3 h-3 transition-transform ${sortDir === 'asc' ? 'rotate-180' : ''}`} />}
          </button>
          <div>Status</div>
          <button
            onClick={() => toggleSort('pnl')}
            aria-label="Sort by P&L"
            className="flex items-center gap-1 hover:text-white/60 transition-colors text-left"
          >
            Net P&L {sortBy === 'pnl' && <ChevronDown className={`w-3 h-3 transition-transform ${sortDir === 'asc' ? 'rotate-180' : ''}`} />}
          </button>
          <div>Setup</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-white/5">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-white/30 text-sm">
              No trades match your filters.
            </div>
          ) : (
            filtered.map((trade, i) => (
              <motion.button
                key={trade.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => setSelectedTrade(trade)}
                aria-label={`View details for ${trade.symbol} trade on ${trade.date}`}
                className="w-full grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-2 px-4 py-3.5 hover:bg-white/3 transition-colors text-left group"
              >
                {/* Symbol */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                    trade.category === 'Indian Index' ? 'bg-purple-500/20 text-purple-400' :
                    trade.category === 'Indian Stock' ? 'bg-blue-500/20 text-blue-400' :
                    trade.category === 'Forex' ? 'bg-emerald-500/20 text-emerald-400' :
                    trade.category === 'Crypto' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {trade.symbol.slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-white text-sm truncate">{trade.symbol}</div>
                    <div className="text-xs text-white/30 truncate">{trade.category}</div>
                  </div>
                </div>

                {/* Date */}
                <div className="flex flex-col justify-center">
                  <div className="text-sm text-white/70">{trade.date}</div>
                  <div className="text-xs text-white/30">{trade.time}</div>
                </div>

                {/* Direction */}
                <div className="flex items-center">
                  <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md ${trade.direction === 'LONG' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>
                    {trade.direction === 'LONG' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {trade.direction}
                  </span>
                </div>

                {/* R:R */}
                <div className="flex items-center">
                  <RRBadge rr={trade.rr} />
                </div>

                {/* Status */}
                <div className="flex items-center">
                  <StatusBadge status={trade.status} />
                </div>

                {/* P&L */}
                <div className="flex flex-col justify-center">
                  <div className={`text-sm font-bold ${trade.netPnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatCurrency(trade.netPnl, trade.category)}
                  </div>
                  <div className="text-xs text-white/30">{trade.pnlPercent > 0 ? '+' : ''}{trade.pnlPercent.toFixed(2)}%</div>
                </div>

                {/* Setup */}
                <div className="flex items-center">
                  <span className="text-xs text-white/40 truncate group-hover:text-white/60 transition-colors">{trade.setup}</span>
                </div>
              </motion.button>
            ))
          )}
        </div>
      </motion.div>

      {/* Trade detail modal */}
      <AnimatePresence>
        {selectedTrade && (
          <TradeDetailModal trade={selectedTrade} onClose={() => setSelectedTrade(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
