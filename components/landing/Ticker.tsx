'use client'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

const tickers = [
  { sym: 'NIFTY 50',   price: '24,832.15', change: '+1.24%', up: true },
  { sym: 'BANKNIFTY',  price: '52,140.80', change: '+0.87%', up: true },
  { sym: 'BTC/USDT',   price: '$96,420',   change: '+2.84%', up: true },
  { sym: 'ETH/USDT',   price: '$3,824',    change: '+1.92%', up: true },
  { sym: 'EUR/USD',    price: '1.0842',    change: '+0.24%', up: true },
  { sym: 'RELIANCE',   price: '₹2,948',    change: '-0.32%', up: false },
  { sym: 'XAU/USD',    price: '$2,648',    change: '+0.82%', up: true },
  { sym: 'GBP/USD',    price: '1.2680',    change: '-0.18%', up: false },
  { sym: 'SOL/USDT',   price: '$218.40',   change: '+4.12%', up: true },
  { sym: 'TCS',        price: '₹4,102',    change: '+2.14%', up: true },
  { sym: 'SENSEX',     price: '81,524',    change: '+0.94%', up: true },
  { sym: 'USD/JPY',    price: '149.82',    change: '+0.42%', up: true },
  { sym: 'INFY',       price: '₹1,834',    change: '+1.78%', up: true },
  { sym: 'XRP/USDT',   price: '$2.14',     change: '+6.42%', up: true },
  { sym: 'HDFC BANK',  price: '₹1,672',    change: '-0.56%', up: false },
  { sym: 'CRUDE OIL',  price: '$72.84',    change: '-1.24%', up: false },
]

const doubled = [...tickers, ...tickers]

export default function Ticker() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.05] py-3" style={{ background: 'rgba(0,0,0,0.4)' }}>
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: 'linear-gradient(90deg, rgba(6,6,8,1), transparent)' }} />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: 'linear-gradient(-90deg, rgba(6,6,8,1), transparent)' }} />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="flex gap-10 whitespace-nowrap"
      >
        {doubled.map((t, i) => (
          <div key={i} className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-white/50">{t.sym}</span>
            <span className="text-xs text-white/75 font-medium">{t.price}</span>
            <span className={`text-xs flex items-center gap-0.5 font-semibold ${t.up ? 'text-emerald-400' : 'text-red-400'}`}>
              {t.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {t.change}
            </span>
            <span className="text-white/[0.08]">│</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
