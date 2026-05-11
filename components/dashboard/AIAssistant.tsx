'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Send, Zap, TrendingUp, AlertCircle, Lightbulb } from 'lucide-react'

const suggestions = [
  'What are my best performing setups?',
  'Why am I losing on Tuesdays?',
  'How can I improve my win rate?',
  'Analyze my last 10 trades',
]

const initialMessages = [
  {
    role: 'ai',
    text: "Hello Arjun! I've analyzed your last 148 trades. Your overall performance is strong with a 72% win rate. I noticed a few patterns worth discussing — want me to walk you through them?",
  },
]

export default function AIAssistant() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const aiResponses: Record<string, string> = {
    default: "Based on your trading data, I can see you're performing well overall. Your trend-following setups have an 82% win rate — your strongest strategy. I'd recommend focusing more on those setups during the first 2 hours of the market.",
    setup: "Your best performing setups are: 1) Trend Following (82% WR, 56 trades), 2) Breakout (78% WR, 42 trades), 3) VWAP Bounce (71% WR, 34 trades). Trend Following generates the most consistent P&L.",
    tuesday: "On Tuesdays, your win rate drops to 54% vs 76% on other days. The data shows you take 40% more trades on Tuesdays, suggesting overtrading. You also tend to enter 15 minutes earlier than your usual optimal window.",
    winrate: "To improve your win rate: 1) Stick to your top 3 setups only, 2) Avoid trading the first 30 minutes, 3) Reduce Tuesday trades by 50%, 4) Use trailing stops to protect winners. These changes could push your win rate to 80%+.",
  }

  const send = async (text: string) => {
    if (!text.trim()) return
    setMessages((m) => [...m, { role: 'user', text }])
    setInput('')
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    const lower = text.toLowerCase()
    const response = lower.includes('setup') ? aiResponses.setup
      : lower.includes('tuesday') ? aiResponses.tuesday
      : lower.includes('win rate') || lower.includes('improve') ? aiResponses.winrate
      : aiResponses.default
    setMessages((m) => [...m, { role: 'ai', text: response }])
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">AI Assistant</h2>
        <p className="text-sm text-white/40">Your personal trading intelligence</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat */}
        <div className="lg:col-span-2 card-premium flex flex-col" style={{ height: '600px' }}>
          <div className="flex items-center gap-3 pb-4 border-b border-white/5 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
              <Brain className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="font-semibold text-white text-sm">TraderMind AI</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Online · Analyzing your trades
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                      <Brain className="w-4 h-4 text-purple-400" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'ai'
                        ? 'glass text-white/80'
                        : 'bg-gradient-to-br from-purple-500/30 to-blue-500/20 text-white border border-purple-500/20'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                    <Brain className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="glass rounded-2xl px-4 py-3 flex gap-1.5 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        className="w-1.5 h-1.5 rounded-full bg-purple-400"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input */}
          <div className="mt-4 flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              placeholder="Ask anything about your trades..."
              className="flex-1 glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none border border-white/5 focus:border-purple-500/40 transition-colors"
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || loading}
              className="btn-primary px-4 py-3 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Suggestions & quick stats */}
        <div className="space-y-4">
          <div className="card-premium">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-4 h-4 text-yellow-400" />
              <div className="text-sm font-semibold text-white">Quick Questions</div>
            </div>
            <div className="space-y-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="w-full text-left text-xs text-white/60 glass rounded-xl px-3 py-2.5 hover:text-white hover:bg-white/8 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="card-premium">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-purple-400" />
              <div className="text-sm font-semibold text-white">AI Summary</div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Trades Analyzed', value: '148', icon: TrendingUp, color: 'text-blue-400' },
                { label: 'Patterns Found', value: '12', icon: Brain, color: 'text-purple-400' },
                { label: 'Alerts Active', value: '3', icon: AlertCircle, color: 'text-orange-400' },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <s.icon className={`w-4 h-4 ${s.color}`} />
                    <span className="text-xs text-white/50">{s.label}</span>
                  </div>
                  <span className="text-sm font-bold text-white">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
