// ─── FOREX PAIRS ───────────────────────────────────────────────────────────
export const FOREX_PAIRS = [
  // Majors
  'EUR/USD','GBP/USD','USD/JPY','USD/CHF','AUD/USD','USD/CAD','NZD/USD',
  // Minors
  'EUR/GBP','EUR/JPY','EUR/CHF','EUR/AUD','EUR/CAD','EUR/NZD',
  'GBP/JPY','GBP/CHF','GBP/AUD','GBP/CAD','GBP/NZD',
  'AUD/JPY','AUD/CHF','AUD/CAD','AUD/NZD',
  'CAD/JPY','CAD/CHF','NZD/JPY','NZD/CHF','NZD/CAD','CHF/JPY',
  // Exotics
  'USD/INR','USD/SGD','USD/HKD','USD/MXN','USD/ZAR','USD/TRY',
  'USD/SEK','USD/NOK','USD/DKK','USD/PLN','USD/HUF','USD/CZK',
  'EUR/PLN','EUR/HUF','EUR/CZK','EUR/SEK','EUR/NOK','EUR/TRY',
  'GBP/PLN','GBP/SEK','GBP/NOK',
]

// ─── METALS & COMMODITIES ───────────────────────────────────────────────────
export const METALS = [
  'XAUUSD','XAGUSD','XPTUSD','XPDUSD',
  'GOLD','SILVER','PLATINUM','PALLADIUM',
  'COPPER','CRUDE OIL','BRENT OIL','NATURAL GAS',
]

// ─── CRYPTO ────────────────────────────────────────────────────────────────
export const CRYPTO = [
  'BTC/USDT','ETH/USDT','BNB/USDT','SOL/USDT','XRP/USDT','ADA/USDT',
  'DOGE/USDT','AVAX/USDT','DOT/USDT','MATIC/USDT','LINK/USDT','UNI/USDT',
  'LTC/USDT','BCH/USDT','ATOM/USDT','FIL/USDT','TRX/USDT','ETC/USDT',
  'XLM/USDT','ALGO/USDT','VET/USDT','ICP/USDT','NEAR/USDT','FTM/USDT',
  'SAND/USDT','MANA/USDT','AXS/USDT','THETA/USDT','EGLD/USDT','HBAR/USDT',
  'ONE/USDT','ENJ/USDT','CHZ/USDT','BAT/USDT','ZEC/USDT','DASH/USDT',
  'XMR/USDT','IOTA/USDT','NEO/USDT','WAVES/USDT','COMP/USDT','AAVE/USDT',
  'MKR/USDT','SNX/USDT','YFI/USDT','SUSHI/USDT','CRV/USDT','1INCH/USDT',
  'BTC/INR','ETH/INR','BNB/INR','SOL/INR','XRP/INR',
]

// ─── INDIAN INDICES ─────────────────────────────────────────────────────────
export const INDIAN_INDICES = [
  'NIFTY 50','BANKNIFTY','FINNIFTY','MIDCPNIFTY','SENSEX',
  'NIFTY IT','NIFTY PHARMA','NIFTY AUTO','NIFTY FMCG','NIFTY METAL',
  'NIFTY REALTY','NIFTY ENERGY','NIFTY INFRA','NIFTY MEDIA',
  'NIFTY SMALLCAP 50','NIFTY MIDCAP 50','NIFTY NEXT 50',
]

// ─── INDIAN F&O STOCKS ──────────────────────────────────────────────────────
export const INDIAN_STOCKS = [
  // Nifty 50
  'RELIANCE','TCS','HDFCBANK','INFY','ICICIBANK','HINDUNILVR','ITC',
  'SBIN','BHARTIARTL','KOTAKBANK','LT','AXISBANK','ASIANPAINT','MARUTI',
  'TITAN','SUNPHARMA','ULTRACEMCO','BAJFINANCE','WIPRO','HCLTECH',
  'NESTLEIND','POWERGRID','NTPC','ONGC','COALINDIA','JSWSTEEL','TATASTEEL',
  'TATAMOTORS','M&M','BAJAJFINSV','TECHM','DRREDDY','CIPLA','DIVISLAB',
  'APOLLOHOSP','ADANIPORTS','ADANIENT','ADANIGREEN','ADANITRANS',
  'GRASIM','HEROMOTOCO','EICHERMOT','BPCL','IOC','HINDALCO','VEDL',
  'INDUSINDBK','SHREECEM','BRITANNIA','PIDILITIND',
  // BankNifty stocks
  'HDFCBANK','ICICIBANK','KOTAKBANK','AXISBANK','SBIN','INDUSINDBK',
  'BANDHANBNK','FEDERALBNK','IDFCFIRSTB','PNB','BANKBARODA','CANBK',
  // Popular F&O
  'ZOMATO','PAYTM','NYKAA','POLICYBZR','DELHIVERY','IRCTC','IRFC',
  'HAL','BEL','BHEL','RVNL','RAILVIKAS','HUDCO','NHPC','SJVN',
  'TATAPOWER','TORNTPOWER','CESC','JSPL','SAIL','NMDC','MOIL',
  'MUTHOOTFIN','CHOLAFIN','BAJAJHLDNG','SBILIFE','HDFCLIFE','ICICIGI',
  'NAUKRI','JUSTDIAL','INDIAMART','AFFLE','ROUTE','TANLA',
  'DEEPAKNTR','AAVAS','HOMEFIRST','CREDITACC','SPANDANA',
  'LALPATHLAB','METROPOLIS','THYROCARE','VIJAYA','KIMS',
  'GMRINFRA','IRB','ASHOKA','SADBHAV','KNR',
  'PAGEIND','MCDOWELL-N','RADICO','GLOBUSSPR','VSTIND',
  'TATACOMM','MTNL','BSNL','RAILTEL','STLTECH',
]

// ─── ALL INSTRUMENTS COMBINED ───────────────────────────────────────────────
export const ALL_INSTRUMENTS = [
  ...INDIAN_INDICES.map(s => ({ value: s, label: s, category: 'Indian Index' })),
  ...INDIAN_STOCKS.map(s => ({ value: s, label: s, category: 'Indian Stock' })),
  ...FOREX_PAIRS.map(s => ({ value: s, label: s, category: 'Forex' })),
  ...METALS.map(s => ({ value: s, label: s, category: 'Metals/Commodities' })),
  ...CRYPTO.map(s => ({ value: s, label: s, category: 'Crypto' })),
]

export const CATEGORIES = ['All', 'Indian Index', 'Indian Stock', 'Forex', 'Metals/Commodities', 'Crypto']

export const SETUPS = [
  'Breakout','Breakdown','Reversal','Trend Follow','VWAP Bounce',
  'Gap Fill','Support Bounce','Resistance Reject','EMA Crossover',
  'Opening Range Breakout','Flag Pattern','Cup & Handle','Head & Shoulders',
  'Double Top','Double Bottom','Triangle','Wedge','Channel','Scalp','News Play',
]

export const EMOTIONS = ['Confident','Calm','Anxious','FOMO','Greedy','Fearful','Neutral','Excited','Frustrated']
export const MISTAKES = ['None','Overtraded','Early Exit','Late Entry','Ignored Stop Loss','Revenge Trade','FOMO Entry','Sized Too Big','Sized Too Small']
