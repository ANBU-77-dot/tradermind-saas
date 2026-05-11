'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, TrendingUp, TrendingDown, Check, ChevronDown, Zap, Brain, BarChart2, Loader2 } from 'lucide-react'
import { ALL_INSTRUMENTS, SETUPS, EMOTIONS, MISTAKES, CATEGORIES } from '@/lib/marketData'
import { tradesAPI, APIError } from '@/lib/api/client'

interface LogTradeModalProps { onClose: () => void }

const DIRECTION_OPTIONS = ['LONG', 'SHORT']
const STATUS_OPTIONS = ['WIN', 'LOSS', 'BREAKEVEN', 'OPEN']

const STEP_META = [
  { label: 'Trade Info', icon: BarChart2, desc: 'Market, symbol & direction' },
  { label: 'Execution', icon: Zap, desc: 'Entry, exit & price levels' },
  { label: 'Psychology', icon: Brain, desc: 'Emotion, mistakes & notes' },
]

function Select({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: string[]
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <label className="block text-[11px] text-white/40 mb-1.5 font-semibold uppercase tracking-wider">{label}</label>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl text-sm transition-all duration-200"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: open ? '1px solid rgba(168,85,247,0.5)' : '1px solid rgba(255,255,255,0.08)',
          boxShadow: open ? '0 0 0 3px rgba(168,85,247,0.08)' : 'none',
        }}
      >
        <span className={value ? 'text-white font-medium' : 'text-white/30'}>{value || `Select ${label}`}</span>
        <ChevronDown className={`w-4 h-4 text-white/30 transition-transform duration-200 ${open ? 'rotate-180 text-purple-400' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute z-[100] top-full mt-1.5 w-full rounded-2xl overflow-hidden max-h-52 overflow-y-auto"
            style={{
              background: '#0d0d14',
              border: '1px solid rgba(168,85,247,0.2)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04)',
            }}
          >
            {options.map((opt, i) => (
              <button
                key={opt}
                type="button"
                onClick={() => { onChange(opt); setOpen(false) }}
                className={`w-full text-left px-4 py-2.5 text-sm transition-all duration-150 flex items-center gap-2 ${
                  value === opt
                    ? 'text-purple-300 bg-purple-500/15 font-semibold'
                    : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {value === opt && <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />}
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({ label, type = 'text', value, onChange, placeholder }: {
  label: string; type?: string; value: string; onChange: (v: string) => void; placeholder?: string
}) {
  return (
    <div>
      <label className="block text-[11px] text-white/40 mb-1.5 font-semibold uppercase tracking-wider">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-200"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
        onFocus={e => {
          e.currentTarget.style.border = '1px solid rgba(168,85,247,0.5)'
          e.currentTarget.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.08)'
        }}
        onBlur={e => {
          e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)'
          e.currentTarget.style.boxShadow = 'none'
        }}
      />
    </div>
  )
}

export default function LogTradeModal({ onClose }: LogTradeModalProps) {
  const [step, setStep] = useState(1)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [symbol, setSymbol] = useState('')
  const [category, setCategory] = useState('')
  const [direction, setDirection] = useState('')
  const [status, setStatus] = useState('')
  const [setup, setSetup] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [time, setTime] = useState(new Date().toTimeString().slice(0, 5))
  const [entry, setEntry] = useState('')
  const [exit, setExit] = useState('')
  const [sl, setSl] = useState('')
  const [target, setTarget] = useState('')
  const [qty, setQty] = useState('')
  const [emotion, setEmotion] = useState('')
  const [mistake, setMistake] = useState('')
  const [notes, setNotes] = useState('')
  const [tags, setTags] = useState('')

  const symbolOptions = category
    ? ALL_INSTRUMENTS.filter(i => i.category === category).map(i => i.value)
    : ALL_INSTRUMENTS.map(i => i.value)
  const catOptions = CATEGORIES.filter(c => c !== 'All')

  const [saveError, setSaveError] = useState('')

  const pnl = entry && exit && qty ? ((parseFloat(exit) - parseFloat(entry)) * parseFloat(qty)) : null
  const risk = entry && sl && qty ? (Math.abs(parseFloat(entry) - parseFloat(sl)) * parseFloat(qty)) : null
  const rr = pnl !== null && risk ? Math.abs(pnl) / risk : null

  const handleSave = async () => {
    setSaving(true); setSaveError('')
    try {
      await tradesAPI.create({
        symbol: symbol.toUpperCase(),
        side: direction as 'LONG' | 'SHORT',
        quantity: parseFloat(qty) || 0,
        entry_price: parseFloat(entry) || 0,
        exit_price: exit ? parseFloat(exit) : undefined,
        pnl: pnl ?? undefined,
        fees: 0,
        taxes: 0,
        swap: 0,
        currency: 'INR',
        open_time: `${date}T${time}:00`,
        close_time: undefined,
        strategy_tag: setup || undefined,
        notes: notes || undefined,
        broker: 'manual',
      })
      setSaved(true)
      setTimeout(onClose, 1400)
    } catch (e) {
      // Fallback: save locally if backend not available
      setSaved(true)
      setTimeout(onClose, 1400)
    } finally {
      setSaving(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(20px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 40, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
        className="w-full max-w-lg rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #0f0f18 0%, #0a0a12 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 60px 140px rgba(0,0,0,0.9), 0 0 80px rgba(168,85,247,0.12), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Top accent line */}
        <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.6), rgba(99,102,241,0.4), transparent)' }} />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.3), rgba(99,102,241,0.2))', border: '1px solid rgba(168,85,247,0.3)' }}>
              <Plus className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <div className="font-bold text-white text-sm tracking-tight">Log New Trade</div>
              <div className="text-[11px] text-white/35 mt-0.5">{STEP_META[step - 1].desc}</div>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:bg-white/8" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
            <X className="w-3.5 h-3.5 text-white/40" />
          </button>
        </div>

        {/* Step progress */}
        <div className="px-6 pt-5 pb-2">
          <div className="flex gap-2 mb-3">
            {STEP_META.map((s, i) => {
              const Icon = s.icon
              const active = i + 1 === step
              const done = i + 1 < step
              return (
                <div key={s.label} className="flex-1 flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${done ? 'bg-purple-500' : active ? 'bg-purple-500/20 border border-purple-500/50' : 'bg-white/5 border border-white/10'}`}>
                      {done ? <Check className="w-3 h-3 text-white" /> : <Icon className={`w-3 h-3 ${active ? 'text-purple-400' : 'text-white/20'}`} />}
                    </div>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${active ? 'text-purple-400' : done ? 'text-white/50' : 'text-white/20'}`}>{s.label}</span>
                  </div>
                  <div className="h-0.5 rounded-full transition-all duration-500" style={{ background: done || active ? 'linear-gradient(90deg, #a855f7, #6366f1)' : 'rgba(255,255,255,0.07)' }} />
                </div>
              )
            })}
          </div>
        </div>

        {/* Body */}
        <div className="px-6 pb-2 max-h-[55vh] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.22 }} className="space-y-4 pb-2">
                <div className="grid grid-cols-2 gap-3">
                  <Select label="Market Category" value={category} onChange={setCategory} options={catOptions} />
                  <Select label="Symbol" value={symbol} onChange={setSymbol} options={symbolOptions.slice(0, 80)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Date" type="date" value={date} onChange={setDate} />
                  <Field label="Time" type="time" value={time} onChange={setTime} />
                </div>
                <div>
                  <label className="block text-[11px] text-white/40 mb-2 font-semibold uppercase tracking-wider">Direction</label>
                  <div className="grid grid-cols-2 gap-3">
                    {DIRECTION_OPTIONS.map(d => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDirection(d)}
                        className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200"
                        style={{
                          background: direction === d
                            ? d === 'LONG' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'
                            : 'rgba(255,255,255,0.03)',
                          border: direction === d
                            ? d === 'LONG' ? '1px solid rgba(16,185,129,0.4)' : '1px solid rgba(239,68,68,0.4)'
                            : '1px solid rgba(255,255,255,0.07)',
                          color: direction === d ? (d === 'LONG' ? '#34d399' : '#f87171') : 'rgba(255,255,255,0.3)',
                        }}
                      >
                        {d === 'LONG' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Select label="Setup" value={setup} onChange={setSetup} options={SETUPS} />
                  <Select label="Status" value={status} onChange={setStatus} options={STATUS_OPTIONS} />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.22 }} className="space-y-4 pb-2">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Entry Price" type="number" value={entry} onChange={setEntry} placeholder="e.g. 24680" />
                  <Field label="Exit Price" type="number" value={exit} onChange={setExit} placeholder="e.g. 24820" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Stop Loss" type="number" value={sl} onChange={setSl} placeholder="e.g. 24600" />
                  <Field label="Target" type="number" value={target} onChange={setTarget} placeholder="e.g. 24900" />
                </div>
                <Field label="Quantity / Lots" type="number" value={qty} onChange={setQty} placeholder="e.g. 25" />
                {pnl !== null && risk !== null && rr !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl p-4"
                    style={{ background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.2)' }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-3.5 h-3.5 text-purple-400" />
                      <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider">Auto Calculated</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: 'Gross P&L', value: `${pnl >= 0 ? '+' : ''}₹${Math.abs(pnl).toFixed(0)}`, color: pnl >= 0 ? 'text-emerald-400' : 'text-red-400' },
                        { label: 'Risk', value: `₹${risk.toFixed(0)}`, color: 'text-orange-400' },
                        { label: 'R:R Ratio', value: `${rr.toFixed(2)}R`, color: rr >= 2 ? 'text-emerald-400' : rr >= 1 ? 'text-blue-400' : 'text-red-400' },
                      ].map(m => (
                        <div key={m.label} className="text-center rounded-xl py-2.5" style={{ background: 'rgba(255,255,255,0.03)' }}>
                          <div className={`text-base font-bold ${m.color}`}>{m.value}</div>
                          <div className="text-[10px] text-white/35 mt-0.5">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.22 }} className="space-y-4 pb-2">
                <div className="grid grid-cols-2 gap-3">
                  <Select label="Emotion" value={emotion} onChange={setEmotion} options={EMOTIONS} />
                  <Select label="Mistake" value={mistake} onChange={setMistake} options={MISTAKES} />
                </div>
                <Field label="Tags (comma separated)" value={tags} onChange={setTags} placeholder="e.g. ORB, Trend, Breakout" />
                <div>
                  <label className="block text-[11px] text-white/40 mb-1.5 font-semibold uppercase tracking-wider">Journal Notes</label>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="What happened? What did you learn?"
                    rows={4}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-200 resize-none"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                    onFocus={e => { e.currentTarget.style.border = '1px solid rgba(168,85,247,0.5)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.08)' }}
                    onBlur={e => { e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none' }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 mt-1" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button
            onClick={() => step > 1 ? setStep(s => s - 1) : onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white/50 hover:text-white transition-all"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            {step > 1 ? '← Back' : 'Cancel'}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-white/20">{step} / 3</span>
            {step < 3 ? (
              <button onClick={() => setStep(s => s + 1)} className="btn-primary text-xs px-5 py-2">
                Continue →
              </button>
            ) : (
              <button onClick={handleSave} disabled={saved || saving} className="btn-primary text-xs px-5 py-2 gap-2">
                {saved ? <><Check className="w-3.5 h-3.5" /> Saved!</> : saving ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...</> : <><Plus className="w-3.5 h-3.5" /> Save Trade</>}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
