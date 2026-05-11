export type TradeDirection = 'LONG' | 'SHORT'
export type TradeStatus = 'WIN' | 'LOSS' | 'BREAKEVEN' | 'OPEN'

export interface Trade {
  id: string
  date: string          // YYYY-MM-DD
  time: string          // HH:MM
  symbol: string
  category: string
  direction: TradeDirection
  setup: string
  entry: number
  exit: number | null
  sl: number
  target: number
  qty: number
  pnl: number
  pnlPercent: number
  rr: number            // actual R:R achieved
  plannedRR: number     // planned R:R
  status: TradeStatus
  emotion: string
  mistake: string
  notes: string
  tags: string[]
  duration: string      // e.g. "2h 15m"
  charges: number
  netPnl: number
}

export const SAMPLE_TRADES: Trade[] = [
  {
    id: '1', date: '2024-12-02', time: '09:32', symbol: 'BANKNIFTY', category: 'Indian Index',
    direction: 'LONG', setup: 'Opening Range Breakout', entry: 52140, exit: 52480, sl: 51980, target: 52600,
    qty: 15, pnl: 5100, pnlPercent: 0.65, rr: 2.1, plannedRR: 2.5, status: 'WIN',
    emotion: 'Confident', mistake: 'None', notes: 'Clean ORB breakout with volume. Held well.',
    tags: ['ORB', 'Trend'], duration: '1h 20m', charges: 180, netPnl: 4920,
  },
  {
    id: '2', date: '2024-12-02', time: '11:15', symbol: 'RELIANCE', category: 'Indian Stock',
    direction: 'SHORT', setup: 'Resistance Reject', entry: 2965, exit: 2948, sl: 2978, target: 2930,
    qty: 50, pnl: 850, pnlPercent: 0.57, rr: 1.3, plannedRR: 2.7, status: 'WIN',
    emotion: 'Calm', mistake: 'Early Exit', notes: 'Exited early, left ₹900 on table.',
    tags: ['Resistance', 'Short'], duration: '45m', charges: 120, netPnl: 730,
  },
  {
    id: '3', date: '2024-12-03', time: '10:05', symbol: 'BTC/USDT', category: 'Crypto',
    direction: 'LONG', setup: 'Breakout', entry: 96200, exit: 97800, sl: 95400, target: 98500,
    qty: 0.1, pnl: 13280, pnlPercent: 1.66, rr: 2.0, plannedRR: 2.9, status: 'WIN',
    emotion: 'Excited', mistake: 'None', notes: 'BTC broke ATH resistance. Strong momentum.',
    tags: ['ATH', 'Breakout', 'Crypto'], duration: '3h 10m', charges: 240, netPnl: 13040,
  },
  {
    id: '4', date: '2024-12-03', time: '14:30', symbol: 'EUR/USD', category: 'Forex',
    direction: 'SHORT', setup: 'Trend Follow', entry: 1.0542, exit: 1.0498, sl: 1.0568, target: 1.0490,
    qty: 10000, pnl: 3680, pnlPercent: 0.42, rr: 1.7, plannedRR: 2.0, status: 'WIN',
    emotion: 'Calm', mistake: 'None', notes: 'USD strength on NFP data. Clean trend.',
    tags: ['Forex', 'NFP', 'Trend'], duration: '2h 45m', charges: 80, netPnl: 3600,
  },
  {
    id: '5', date: '2024-12-04', time: '09:45', symbol: 'NIFTY 50', category: 'Indian Index',
    direction: 'LONG', setup: 'Gap Fill', entry: 24680, exit: 24620, sl: 24600, target: 24820,
    qty: 25, pnl: -1500, pnlPercent: -0.24, rr: -0.75, plannedRR: 2.0, status: 'LOSS',
    emotion: 'Anxious', mistake: 'Ignored Stop Loss', notes: 'Held past SL hoping for reversal. Bad discipline.',
    tags: ['Gap', 'Loss', 'Mistake'], duration: '30m', charges: 90, netPnl: -1590,
  },
  {
    id: '6', date: '2024-12-04', time: '11:00', symbol: 'XAUUSD', category: 'Metals/Commodities',
    direction: 'LONG', setup: 'Support Bounce', entry: 2648.50, exit: 2672.30, sl: 2638.00, target: 2680.00,
    qty: 2, pnl: 3960, pnlPercent: 0.90, rr: 2.3, plannedRR: 3.0, status: 'WIN',
    emotion: 'Confident', mistake: 'None', notes: 'Gold bounced perfectly off 2648 support.',
    tags: ['Gold', 'Support', 'Metal'], duration: '4h 20m', charges: 60, netPnl: 3900,
  },
  {
    id: '7', date: '2024-12-05', time: '10:20', symbol: 'TCS', category: 'Indian Stock',
    direction: 'LONG', setup: 'EMA Crossover', entry: 4102, exit: 4138, sl: 4080, target: 4160,
    qty: 30, pnl: 1080, pnlPercent: 0.88, rr: 1.6, plannedRR: 2.6, status: 'WIN',
    emotion: 'Calm', mistake: 'Early Exit', notes: 'EMA 9/21 crossover on 15min. Exited before target.',
    tags: ['EMA', 'IT', 'Crossover'], duration: '1h 50m', charges: 110, netPnl: 970,
  },
  {
    id: '8', date: '2024-12-05', time: '14:00', symbol: 'ETH/USDT', category: 'Crypto',
    direction: 'SHORT', setup: 'Double Top', entry: 3820, exit: 3780, sl: 3850, target: 3740,
    qty: 0.5, pnl: 1660, pnlPercent: 1.05, rr: 1.3, plannedRR: 2.7, status: 'WIN',
    emotion: 'Neutral', mistake: 'Early Exit', notes: 'Double top on 1H. Exited too early.',
    tags: ['ETH', 'Double Top', 'Short'], duration: '2h 10m', charges: 45, netPnl: 1615,
  },
  {
    id: '9', date: '2024-12-06', time: '09:30', symbol: 'BANKNIFTY', category: 'Indian Index',
    direction: 'SHORT', setup: 'Opening Range Breakout', entry: 52380, exit: 52380, sl: 52520, target: 52100,
    qty: 15, pnl: 0, pnlPercent: 0, rr: 0, plannedRR: 2.0, status: 'BREAKEVEN',
    emotion: 'Frustrated', mistake: 'None', notes: 'Stopped at entry after whipsaw. Moved SL to BE.',
    tags: ['ORB', 'Breakeven'], duration: '25m', charges: 160, netPnl: -160,
  },
  {
    id: '10', date: '2024-12-06', time: '11:30', symbol: 'GBP/USD', category: 'Forex',
    direction: 'LONG', setup: 'Reversal', entry: 1.2680, exit: 1.2640, sl: 1.2650, target: 1.2740,
    qty: 10000, pnl: -3320, pnlPercent: -0.32, rr: -1.33, plannedRR: 2.0, status: 'LOSS',
    emotion: 'FOMO', mistake: 'FOMO Entry', notes: 'Entered late chasing the move. Classic FOMO.',
    tags: ['Forex', 'FOMO', 'Loss'], duration: '1h 05m', charges: 75, netPnl: -3395,
  },
  {
    id: '11', date: '2024-12-09', time: '10:00', symbol: 'INFY', category: 'Indian Stock',
    direction: 'LONG', setup: 'Breakout', entry: 1835, exit: 1862, sl: 1818, target: 1875,
    qty: 80, pnl: 2160, pnlPercent: 1.47, rr: 1.6, plannedRR: 2.4, status: 'WIN',
    emotion: 'Confident', mistake: 'None', notes: 'Clean breakout above 1830 resistance.',
    tags: ['IT', 'Breakout'], duration: '2h 30m', charges: 140, netPnl: 2020,
  },
  {
    id: '12', date: '2024-12-09', time: '13:45', symbol: 'SOL/USDT', category: 'Crypto',
    direction: 'LONG', setup: 'Flag Pattern', entry: 218.40, exit: 234.60, sl: 210.00, target: 240.00,
    qty: 10, pnl: 13520, pnlPercent: 7.42, rr: 1.93, plannedRR: 2.6, status: 'WIN',
    emotion: 'Excited', mistake: 'None', notes: 'Bull flag on 4H. Strong breakout with volume.',
    tags: ['SOL', 'Flag', 'Crypto'], duration: '5h 20m', charges: 180, netPnl: 13340,
  },
]
