"use client"

import { motion } from "framer-motion"
import { Target, TrendingUp, Flame, Clock } from "lucide-react"

const stats = [
  {
    label: "Tasks Done",
    value: "12",
    total: "/18",
    icon: Target,
    color: "var(--apple-blue)",
    bg: "var(--apple-blue-light)",
  },
  {
    label: "Focus Time",
    value: "4.5",
    total: "hrs",
    icon: Clock,
    color: "var(--apple-orange)",
    bg: "rgba(255,149,0,0.1)",
  },
  {
    label: "Streak",
    value: "14",
    total: "days",
    icon: Flame,
    color: "var(--apple-red)",
    bg: "rgba(255,59,48,0.1)",
  },
  {
    label: "Productivity",
    value: "87",
    total: "%",
    icon: TrendingUp,
    color: "var(--apple-green)",
    bg: "rgba(52,199,89,0.1)",
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * index, duration: 0.4 }}
          className="glass-card glass-card-hover p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <span
              className="flex items-center justify-center w-10 h-10 rounded-xl"
              style={{ backgroundColor: stat.bg }}
            >
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</span>
            <span className="text-sm text-muted-foreground">{stat.total}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  )
}
