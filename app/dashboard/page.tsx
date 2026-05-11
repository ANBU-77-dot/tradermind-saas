'use client'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Sidebar from '@/components/dashboard/Sidebar'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import Overview from '@/components/dashboard/Overview'
import Analytics from '@/components/dashboard/Analytics'
import Psychology from '@/components/dashboard/Psychology'
import AIAssistant from '@/components/dashboard/AIAssistant'
import RiskMeter from '@/components/dashboard/RiskMeter'
import TradingCalendar from '@/components/dashboard/TradingCalendar'
import Trades from '@/components/dashboard/Trades'
import Portfolio from '@/components/dashboard/Portfolio'
import GlobalMarkets from '@/components/dashboard/GlobalMarkets'
import IndianMarket from '@/components/dashboard/IndianMarket'
import LogTradeModal from '@/components/dashboard/LogTradeModal'
import BrokerImport from '@/components/dashboard/BrokerImport'

export default function DashboardPage() {
  const [active, setActive] = useState('overview')
  const [showLogTrade, setShowLogTrade] = useState(false)

  const renderPanel = () => {
    switch (active) {
      case 'overview':       return <Overview onLogTrade={() => setShowLogTrade(true)} />
      case 'analytics':      return <Analytics />
      case 'psychology':     return <Psychology />
      case 'ai':             return <AIAssistant />
      case 'risk':           return <RiskMeter />
      case 'calendar':       return <TradingCalendar />
      case 'broker-import':  return <BrokerImport />
      case 'trades':         return <Trades onLogTrade={() => setShowLogTrade(true)} />
      case 'portfolio':      return <Portfolio />
      case 'global-markets': return <GlobalMarkets />
      case 'indian-market':  return <IndianMarket />
      default: return (
        <div className="flex items-center justify-center h-64 text-white/30 text-sm">
          {active.charAt(0).toUpperCase() + active.slice(1)} — Coming soon
        </div>
      )
    }
  }

  return (
    <div className="flex h-screen bg-[#060608] overflow-hidden">
      <Sidebar active={active} setActive={setActive} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader setActive={setActive} onLogTrade={() => setShowLogTrade(true)} />
        <main className="flex-1 overflow-y-auto p-6" id="main-content">
          {renderPanel()}
        </main>
      </div>

      <AnimatePresence>
        {showLogTrade && <LogTradeModal onClose={() => setShowLogTrade(false)} />}
      </AnimatePresence>
    </div>
  )
}
