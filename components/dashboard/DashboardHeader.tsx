'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, Zap, X, Plus, TrendingUp, AlertCircle, Brain, Settings, User, LogOut, ChevronDown } from 'lucide-react'
import Link from 'next/link'

const notifications = [
  { id: 1, type: 'ai',    title: 'AI Insight Ready',  desc: 'Your weekly psychology report is ready to view.',       time: '2m ago',  read: false },
  { id: 2, type: 'win',   title: 'Trade Win 🎉',       desc: 'BANKNIFTY LONG closed +₹4,920 (2.1R)',                  time: '1h ago',  read: false },
  { id: 3, type: 'alert', title: 'Risk Alert',         desc: 'Daily loss limit 80% reached. Trade carefully.',        time: '3h ago',  read: false },
  { id: 4, type: 'win',   title: 'Trade Win',          desc: 'BTC/USDT LONG closed +$160 (2.0R)',                     time: '5h ago',  read: true  },
  { id: 5, type: 'ai',    title: 'Pattern Detected',   desc: 'FOMO trading pattern detected on Tuesday sessions.',    time: '1d ago',  read: true  },
]

const notifIcon: Record<string, React.ReactNode> = {
  ai:    <Brain className="w-4 h-4 text-purple-400" />,
  win:   <TrendingUp className="w-4 h-4 text-emerald-400" />,
  alert: <AlertCircle className="w-4 h-4 text-orange-400" />,
}

interface DashboardHeaderProps {
  setActive?: (id: string) => void
  onLogTrade?: () => void
}

export default function DashboardHeader({ setActive, onLogTrade }: DashboardHeaderProps) {
  const [showNotif, setShowNotif] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [notifs, setNotifs] = useState(notifications)
  const [search, setSearch] = useState('')
  const notifRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  const unread = notifs.filter(n => !n.read).length

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotif(false)
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setShowProfile(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })))
  const markRead = (id: number) => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x))

  return (
    <header className="h-16 glass-strong border-b border-white/5 flex items-center justify-between px-6 shrink-0 relative z-40">
      <div>
        <div className="text-xs text-white/40">Good morning,</div>
        <div className="font-semibold text-white text-sm">Arjun Sharma 👋</div>
      </div>

      <div className="flex items-center gap-3">
        {/* Log Trade */}
        <button
          onClick={onLogTrade}
          className="hidden md:flex btn-primary text-xs px-4 py-2 gap-1.5"
          aria-label="Log a new trade"
        >
          <Plus className="w-3.5 h-3.5" /> Log Trade
        </button>

        {/* Search */}
        <div className="hidden md:flex items-center gap-2 glass rounded-xl px-4 py-2 w-52">
          <Search className="w-4 h-4 text-white/30 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search trades..."
            aria-label="Search trades"
            className="bg-transparent text-sm text-white/60 placeholder-white/30 outline-none w-full"
          />
          {search && (
            <button onClick={() => setSearch('')} aria-label="Clear search">
              <X className="w-3 h-3 text-white/30 hover:text-white/60" />
            </button>
          )}
        </div>

        {/* AI badge */}
        <motion.div
          animate={{ boxShadow: ['0 0 10px rgba(168,85,247,0.3)', '0 0 20px rgba(168,85,247,0.6)', '0 0 10px rgba(168,85,247,0.3)'] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-xs text-purple-400 font-semibold cursor-default select-none"
        >
          <Zap className="w-3 h-3" /> AI Active
        </motion.div>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => { setShowNotif(v => !v); setShowProfile(false) }}
            aria-label={`Notifications${unread > 0 ? `, ${unread} unread` : ''}`}
            aria-expanded={showNotif}
            aria-haspopup="true"
            className="relative w-9 h-9 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <Bell className="w-4 h-4 text-white/60" />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-purple-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotif && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-12 w-80 glass-strong rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
                role="dialog"
                aria-label="Notifications"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <div className="flex items-center gap-2">
                    {unread > 0 && (
                      <button onClick={markAllRead} className="text-xs text-purple-400 hover:text-purple-300 transition-colors">
                        Mark all read
                      </button>
                    )}
                    <button onClick={() => setShowNotif(false)} aria-label="Close notifications" className="text-white/30 hover:text-white/60">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifs.map(n => (
                    <button
                      key={n.id}
                      onClick={() => markRead(n.id)}
                      className={`w-full flex gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left border-b border-white/[0.03] ${!n.read ? 'bg-purple-500/5' : ''}`}
                    >
                      <div className="w-8 h-8 rounded-lg glass flex items-center justify-center shrink-0 mt-0.5">
                        {notifIcon[n.type]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white">{n.title}</span>
                          {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />}
                        </div>
                        <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{n.desc}</p>
                        <span className="text-[10px] text-white/30 mt-1 block">{n.time}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => { setShowProfile(v => !v); setShowNotif(false) }}
            aria-label="Profile menu"
            aria-expanded={showProfile}
            aria-haspopup="true"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
              AS
            </div>
            <ChevronDown className={`w-3 h-3 text-white/40 transition-transform hidden md:block ${showProfile ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-12 w-56 glass-strong rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
                role="menu"
              >
                <div className="px-4 py-3 border-b border-white/5">
                  <div className="font-semibold text-white text-sm">Arjun Sharma</div>
                  <div className="text-xs text-white/40">arjun@tradermind.ai</div>
                  <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/20 text-xs text-purple-400 font-semibold">
                    <Zap className="w-2.5 h-2.5" /> Pro Plan
                  </div>
                </div>
                {[
                  { icon: User,     label: 'My Profile',   action: () => {} },
                  { icon: Settings, label: 'Settings',     action: () => setActive?.('settings') },
                  { icon: Brain,    label: 'AI Assistant', action: () => { setActive?.('ai'); setShowProfile(false) } },
                ].map(item => (
                  <button
                    key={item.label}
                    onClick={() => { item.action(); setShowProfile(false) }}
                    role="menuitem"
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors text-sm text-white/60 hover:text-white"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
                <div className="border-t border-white/5">
                  <Link
                    href="/"
                    role="menuitem"
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-500/10 transition-colors text-sm text-white/60 hover:text-red-400"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
