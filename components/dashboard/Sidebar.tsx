'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain, LayoutDashboard, TrendingUp, BarChart3, Heart,
  Calendar, Briefcase, Shield, Bot, Settings, LogOut,
  ChevronLeft, ChevronRight, Zap, Globe, Flag, Link2
} from 'lucide-react'
import Link from 'next/link'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview',        id: 'overview',        color: 'text-purple-400' },
  { icon: TrendingUp,      label: 'Trades',           id: 'trades',          color: 'text-blue-400' },
  { icon: BarChart3,       label: 'Analytics',        id: 'analytics',       color: 'text-indigo-400' },
  { icon: Heart,           label: 'Psychology',       id: 'psychology',      color: 'text-pink-400' },
  { icon: Calendar,        label: 'Calendar',         id: 'calendar',        color: 'text-cyan-400' },
  { icon: Briefcase,       label: 'Portfolio',        id: 'portfolio',       color: 'text-emerald-400' },
  { icon: Shield,          label: 'Risk',             id: 'risk',            color: 'text-orange-400' },
  { icon: Bot,             label: 'AI Assistant',     id: 'ai',              color: 'text-purple-400' },
  { icon: Link2,           label: 'Broker Import',    id: 'broker-import',   color: 'text-cyan-400' },
]

const marketItems = [
  { icon: Globe, label: 'Global Markets', id: 'global-markets', color: 'text-blue-400' },
  { icon: Flag,  label: 'Indian Market',  id: 'indian-market',  color: 'text-orange-400' },
]

interface SidebarProps {
  active: string
  setActive: (id: string) => void
}

export default function Sidebar({ active, setActive }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative h-screen flex flex-col shrink-0 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, rgba(10,10,14,0.98) 0%, rgba(8,8,12,0.99) 100%)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-0 w-full h-32 opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(168,85,247,0.4), transparent 70%)' }} />

      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-white/[0.05] shrink-0 relative z-10">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shrink-0 glow-sm-purple">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-bold text-base whitespace-nowrap"
              >
                Trader<span className="text-gradient">Mind</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto relative z-10">
        {/* Main nav */}
        {navItems.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive ? 'text-white' : 'text-white/35 hover:text-white/65'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.18), rgba(99,102,241,0.12))' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-purple-400" />
              )}
              <item.icon className={`w-[18px] h-[18px] shrink-0 relative z-10 transition-colors ${isActive ? item.color : ''}`} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="text-sm font-medium whitespace-nowrap relative z-10"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )
        })}

        {/* Markets section */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-4 pb-1 px-3"
            >
              <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.15em]">Markets</div>
            </motion.div>
          )}
        </AnimatePresence>

        {marketItems.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive ? 'text-white' : 'text-white/35 hover:text-white/65'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.18), rgba(16,185,129,0.12))' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-blue-400" />
              )}
              <item.icon className={`w-[18px] h-[18px] shrink-0 relative z-10 transition-colors ${isActive ? item.color : ''}`} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="text-sm font-medium whitespace-nowrap relative z-10"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </nav>

      {/* AI badge */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mx-3 mb-3 relative z-10"
          >
            <div className="glass rounded-xl p-3 border border-purple-500/20">
              <div className="flex items-center gap-2 mb-1">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-purple-400"
                />
                <span className="text-xs font-semibold text-purple-400">AI Active</span>
              </div>
              <div className="text-[10px] text-white/30 leading-relaxed">Analyzing 148 trades in real-time</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom */}
      <div className="p-2 border-t border-white/[0.05] space-y-0.5 relative z-10">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/35 hover:text-white/65 transition-colors">
          <Settings className="w-[18px] h-[18px] shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium">
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <Link href="/" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/35 hover:text-red-400 transition-colors">
          <LogOut className="w-[18px] h-[18px] shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium">
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 glass-strong rounded-full flex items-center justify-center border border-white/10 hover:border-purple-500/40 transition-colors z-20"
      >
        {collapsed ? <ChevronRight className="w-3 h-3 text-white/60" /> : <ChevronLeft className="w-3 h-3 text-white/60" />}
      </button>
    </motion.aside>
  )
}
