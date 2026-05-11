'use client'
import { motion } from 'framer-motion'
import { Brain } from 'lucide-react'

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[#080808] flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-6">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center glow-purple"
        >
          <Brain className="w-8 h-8 text-white" />
        </motion.div>
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
              }}
              className="w-2 h-2 rounded-full bg-purple-400"
            />
          ))}
        </div>
        <p className="text-sm text-white/40">Loading TraderMind...</p>
      </div>
    </div>
  )
}
