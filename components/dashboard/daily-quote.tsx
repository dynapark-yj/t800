"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const quotes = [
  {
    text: "The key is not to prioritize what's on your schedule, but to schedule your priorities.",
    author: "Stephen R. Covey",
  },
  {
    text: "Time is what we want most, but what we use worst.",
    author: "William Penn",
  },
  {
    text: "The bad news is time flies. The good news is you're the pilot.",
    author: "Michael Altshuler",
  },
  {
    text: "Until we can manage time, we can manage nothing else.",
    author: "Peter Drucker",
  },
]

export function DailyQuote() {
  const today = new Date()
  const quote = quotes[today.getDate() % quotes.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.5 }}
      className="glass-card p-8 relative overflow-hidden"
    >
      <div className="absolute top-4 right-4 opacity-[0.06]">
        <Quote className="w-24 h-24 text-foreground" />
      </div>
      <div className="relative">
        <p className="font-serif text-xl lg:text-2xl leading-relaxed text-foreground tracking-tight text-balance">
          {`"${quote.text}"`}
        </p>
        <p className="mt-4 text-sm font-medium text-muted-foreground">
          {"-- "}
          {quote.author}
        </p>
      </div>
    </motion.div>
  )
}
