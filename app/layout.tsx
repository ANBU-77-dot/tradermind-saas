import type { Metadata } from 'next'
import { Inter, DM_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })

export const metadata: Metadata = {
  title: 'TraderMind — Your AI Trading Journal. Reimagined.',
  description: 'Track every trade, understand your psychology, and improve performance using powerful AI insights.',
  keywords: 'trading journal, AI trading, trade analytics, trading psychology',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable} dark`}>
      <body className="bg-[#080808] text-white antialiased">{children}</body>
    </html>
  )
}
