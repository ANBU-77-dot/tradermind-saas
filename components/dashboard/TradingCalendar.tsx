'use client'
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft, ChevronRight, TrendingUp, TrendingDown,
  X, Clock, Target, Shield, Brain, Tag, FileText,
  Plus, Calendar as CalIcon
} from 'lucide-react'
import { SAMPLE_TRADES, type Trade } from '@/lib/tradeData'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}
function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

function formatCurrency(val: number) {
  const abs = Math.abs(val)
  const str = abs >= 100000 ? `₹${(abs / 100000).toFixed(2)}L` : `₹${abs.toLocaleString('en-IN')}`
  return val >= 0 ? `+${str}` : `-${str}`
}

function RRBadge({ rr }: { rr: number }) {
  const color = rr >= 2 ? 'text-emerald-400 bg-emerald-500/10' : rr >= 1 ? 'text-blue-400 bg-blue-500/10' : 'text-red-400 bg-red-500/10'
  return (
    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${color}`}>
      {rr > 0 ? `${rr.toFixed(1)}R` : `${rr.toFixed(1)}R`}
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
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="glass-strong rounded-3xl p-6 w-full max-w-lg border border-white/10 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${trade.direction === 'LONG' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                {trade.direction}
              </span>
              <span className="text-xs text-white/40 glass px-2 py-0.5 rounded-md">{trade.category}</span>
            </div>
            <div className="text-2xl font-bold text-white">{trade.symbol}</div>
            <div className="text-sm text-white/40">{trade.date} · {trade.time} · {trade.duration}</div>
          </div>
          <button onClick={onClose} className="w-8 h-8 glass rounded-xl flex items-center justify-center hover:bg-white/10">
            <X className="w-4 h-4 text-white/60" />
          </button>
        </div>

        {/* P&L Hero */}
        <div className={`rounded-2xl p-5 mb-6 ${isWin ? 'bg-emerald-500/10 border border-emerald-500/20' : isLoss ? 'bg-red-500/10 border border-red-500/20' : 'bg-white/5 border border-white/10'}`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-white/40 mb-1">Net P&L</div>
              <div className={`text-3xl font-bold ${isWin ? 'text-emerald-400' : isLoss ? 'text-red-400' : 'text-white/60'}`}>
                {formatCurrency(trade.netPnl)}
              </div>
              <div className="text-xs text-white/40 mt-1">Gross: {formatCurrency(trade.pnl)} · Charges: ₹{trade.charges}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-white/40 mb-1">Status</div>
              <div className={`text-lg font-bold ${isWin ? 'text-emerald-400' : isLoss ? 'text-red-400' : 'text-white/60'}`}>
                {trade.status}
              </div>
            </div>
          </div>
        </div>

        {/* Key metrics grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Actual R:R', value: <RRBadge rr={trade.rr} />, icon: Target },
            { label: 'Planned R:R', value: `${trade.plannedRR}R`, icon: Shield },
            { label: 'P&L %', value: `${trade.pnlPercent > 0 ? '+' : ''}${trade.pnlPercent.toFixed(2)}%`, icon: TrendingUp },
          ].map((m) => (
            <div key={m.label} className="glass rounded-xl p-3 text-center">
              <m.icon className="w-4 h-4 text-white/30 mx-auto mb-1" />
              <div className="text-sm font-bold text-white">{m.value}</div>
              <div className="text-xs text-white/40">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Trade details */}
        <div className="space-y-3 mb-6">
          <div className="text-xs font-semibold text-white/40 uppercase tracking-widest">Trade Details</div>
          {[
            { label: 'Entry', value: trade.entry },
            { label: 'Exit', value: trade.exit ?? 'Open' },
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
              <div className={`text-sm font-semibold ${trade.mistake === 'None' ? 'text-emerald-400' : 'text-orange-400'}`}>{trade.mistake}</div>
            </div>
          </div>
        </div>

        {/* Setup & Tags */}
        <div className="space-y-3 mb-6">
          <div className="text-xs font-semibold text-white/40 uppercase tracking-widest">Setup</div>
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
              <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Notes</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">{trade.notes}</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

function DayCell({
  day, trades, isToday, isCurrentMonth, onClick
}: {
  day: number
  trades: Trade[]
  isToday: boolean
  isCurrentMonth: boolean
  onClick: () => void
}) {
  const totalPnl = trades.reduce((s, t) => s + t.netPnl, 0)
  const wins = trades.filter(t => t.status === 'WIN').length
  const losses = trades.filter(t => t.status === 'LOSS').length
  const hasTrades = trades.length > 0

  return (
    <motion.div
      whileHover={hasTrades ? { scale: 1.02 } : {}}
      onClick={hasTrades ? onClick : undefined}
      className={`min-h-[90px] rounded-xl p-2 transition-all duration-200 relative
        ${isCurrentMonth ? '' : 'opacity-30'}
        ${hasTrades ? 'cursor-pointer' : ''}
        ${isToday ? 'ring-1 ring-purple-500/60' : ''}
        ${hasTrades
          ? totalPnl > 0
            ? 'bg-emerald-500/5 border border-emerald-500/15 hover:border-emerald-500/30'
            : totalPnl < 0
            ? 'bg-red-500/5 border border-red-500/15 hover:border-red-500/30'
            : 'glass border border-white/8 hover:border-white/15'
          : 'glass border border-white/5'
        }`}
    >
      {/* Day number */}
      <div className={`text-xs font-semibold mb-1.5 w-6 h-6 flex items-center justify-center rounded-full
        ${isToday ? 'bg-purple-500 text-white' : 'text-white/50'}`}>
        {day}
      </div>

      {hasTrades && (
        <>
          {/* P&L */}
          <div className={`text-xs font-bold leading-tight ${totalPnl > 0 ? 'text-emerald-400' : totalPnl < 0 ? 'text-red-400' : 'text-white/50'}`}>
            {formatCurrency(totalPnl)}
          </div>

          {/* Trade count & W/L */}
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[10px] text-white/30">{trades.length}T</span>
            {wins > 0 && <span className="text-[10px] text-emerald-400">{wins}W</span>}
            {losses > 0 && <span className="text-[10px] text-red-400">{losses}L</span>}
          </div>

          {/* RR dots */}
          <div className="flex gap-0.5 mt-1 flex-wrap">
            {trades.slice(0, 4).map((t, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${t.status === 'WIN' ? 'bg-emerald-400' : t.status === 'LOSS' ? 'bg-red-400' : 'bg-white/30'}`}
              />
            ))}
            {trades.length > 4 && <span className="text-[9px] text-white/30">+{trades.length - 4}</span>}
          </div>
        </>
      )}
    </motion.div>
  )
}

function DayTradesPanel({ date, trades, onClose, onSelectTrade }: {
  date: string
  trades: Trade[]
  onClose: () => void
  onSelectTrade: (t: Trade) => void
}) {
  const totalPnl = trades.reduce((s, t) => s + t.netPnl, 0)
  const totalRR = trades.length ? (trades.reduce((s, t) => s + t.rr, 0) / trades.length) : 0
  const wins = trades.filter(t => t.status === 'WIN').length

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="glass-strong rounded-2xl p-5 border border-white/10 h-full overflow-y-auto"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-semibold text-white">{date}</div>
          <div className="text-xs text-white/40">{trades.length} trades</div>
        </div>
        <button onClick={onClose} className="w-7 h-7 glass rounded-lg flex items-center justify-center hover:bg-white/10">
          <X className="w-3.5 h-3.5 text-white/60" />
        </button>
      </div>

      {/* Day summary */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="glass rounded-xl p-2.5 text-center">
          <div className={`text-sm font-bold ${totalPnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{formatCurrency(totalPnl)}</div>
          <div className="text-[10px] text-white/40">Net P&L</div>
        </div>
        <div className="glass rounded-xl p-2.5 text-center">
          <div className="text-sm font-bold text-blue-400">{totalRR.toFixed(1)}R</div>
          <div className="text-[10px] text-white/40">Avg R:R</div>
        </div>
        <div className="glass rounded-xl p-2.5 text-center">
          <div className="text-sm font-bold text-purple-400">{trades.length ? Math.round((wins / trades.length) * 100) : 0}%</div>
          <div className="text-[10px] text-white/40">Win Rate</div>
        </div>
      </div>

      {/* Trade list */}
      <div className="space-y-2">
        {trades.map((trade) => (
          <motion.button
            key={trade.id}
            whileHover={{ scale: 1.01 }}
            onClick={() => onSelectTrade(trade)}
            className="w-full glass rounded-xl p-3 text-left hover:bg-white/5 transition-colors border border-white/5 hover:border-white/10"
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${trade.direction === 'LONG' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                  {trade.direction}
                </span>
                <span className="text-sm font-semibold text-white">{trade.symbol}</span>
              </div>
              <span className={`text-sm font-bold ${trade.netPnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {formatCurrency(trade.netPnl)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-white/40">
              <span>{trade.setup}</span>
              <div className="flex items-center gap-2">
                <RRBadge rr={trade.rr} />
                <span>{trade.time}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

export default function TradingCalendar() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selectedDay, setSelectedDay] = useState<string | null>(null)
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null)

  const tradesByDate = useMemo(() => {
    const map: Record<string, Trade[]> = {}
    SAMPLE_TRADES.forEach((t) => {
      if (!map[t.date]) map[t.date] = []
      map[t.date].push(t)
    })
    return map
  }, [])

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)
  const prevMonthDays = getDaysInMonth(year, month - 1)

  // Monthly stats
  const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`
  const monthTrades = SAMPLE_TRADES.filter(t => t.date.startsWith(monthStr))
  const monthPnl = monthTrades.reduce((s, t) => s + t.netPnl, 0)
  const monthWins = monthTrades.filter(t => t.status === 'WIN').length
  const monthLosses = monthTrades.filter(t => t.status === 'LOSS').length
  const monthAvgRR = monthTrades.length ? (monthTrades.reduce((s, t) => s + t.rr, 0) / monthTrades.length) : 0
  const monthWinRate = monthTrades.length ? Math.round((monthWins / monthTrades.length) * 100) : 0

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1) } else setMonth(m => m - 1); setSelectedDay(null) }
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(y => y + 1) } else setMonth(m => m + 1); setSelectedDay(null) }

  const cells: { day: number; currentMonth: boolean; dateStr: string }[] = []
  for (let i = 0; i < firstDay; i++) {
    const d = prevMonthDays - firstDay + i + 1
    const m2 = month === 0 ? 12 : month
    const y2 = month === 0 ? year - 1 : year
    cells.push({ day: d, currentMonth: false, dateStr: `${y2}-${String(m2).padStart(2,'0')}-${String(d).padStart(2,'0')}` })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, currentMonth: true, dateStr: `${year}-${String(month + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}` })
  }
  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    const m2 = month === 11 ? 1 : month + 2
    const y2 = month === 11 ? year + 1 : year
    cells.push({ day: d, currentMonth: false, dateStr: `${y2}-${String(m2).padStart(2,'0')}-${String(d).padStart(2,'0')}` })
  }

  const selectedDayTrades = selectedDay ? (tradesByDate[selectedDay] ?? []) : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Trading Calendar</h2>
          <p className="text-sm text-white/40">Journal view with daily P&L and trade details</p>
        </div>
        <button className="btn-primary text-xs px-4 py-2">
          <Plus className="w-3.5 h-3.5" /> Log Trade
        </button>
      </div>

      {/* Monthly summary bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-3"
      >
        {[
          { label: 'Month P&L', value: formatCurrency(monthPnl), color: monthPnl >= 0 ? 'text-emerald-400' : 'text-red-400' },
          { label: 'Trades', value: String(monthTrades.length), color: 'text-white' },
          { label: 'Win Rate', value: `${monthWinRate}%`, color: 'text-blue-400' },
          { label: 'Avg R:R', value: `${monthAvgRR.toFixed(1)}R`, color: 'text-purple-400' },
          { label: 'W / L', value: `${monthWins} / ${monthLosses}`, color: 'text-white' },
        ].map((s) => (
          <div key={s.label} className="card-premium py-3 text-center">
            <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-white/40">{s.label}</div>
          </div>
        ))}
      </motion.div>

      <div className={`grid gap-6 ${selectedDay && selectedDayTrades.length > 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-1'}`}>
        {/* Calendar */}
        <div className={selectedDay && selectedDayTrades.length > 0 ? 'lg:col-span-2' : ''}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-premium"
          >
            {/* Month nav */}
            <div className="flex items-center justify-between mb-6">
              <button onClick={prevMonth} className="w-8 h-8 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
                <ChevronLeft className="w-4 h-4 text-white/60" />
              </button>
              <div className="text-lg font-bold text-white">{MONTHS[month]} {year}</div>
              <button onClick={nextMonth} className="w-8 h-8 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
                <ChevronRight className="w-4 h-4 text-white/60" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1.5 mb-1.5">
              {DAYS.map((d) => (
                <div key={d} className="text-center text-xs font-semibold text-white/30 py-1">{d}</div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1.5">
              {cells.map((cell, i) => (
                <DayCell
                  key={i}
                  day={cell.day}
                  trades={tradesByDate[cell.dateStr] ?? []}
                  isToday={cell.dateStr === today.toISOString().split('T')[0]}
                  isCurrentMonth={cell.currentMonth}
                  onClick={() => setSelectedDay(cell.dateStr === selectedDay ? null : cell.dateStr)}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-white/5">
              {[
                { color: 'bg-emerald-400', label: 'Profit day' },
                { color: 'bg-red-400', label: 'Loss day' },
                { color: 'bg-white/30', label: 'Breakeven' },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                  <span className="text-xs text-white/40">{l.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Day detail panel */}
        <AnimatePresence>
          {selectedDay && selectedDayTrades.length > 0 && (
            <DayTradesPanel
              date={selectedDay}
              trades={selectedDayTrades}
              onClose={() => setSelectedDay(null)}
              onSelectTrade={setSelectedTrade}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Trade detail modal */}
      <AnimatePresence>
        {selectedTrade && (
          <TradeDetailModal trade={selectedTrade} onClose={() => setSelectedTrade(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
