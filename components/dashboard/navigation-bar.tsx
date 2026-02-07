"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Calendar, Settings, Bell } from "lucide-react"

export function NavigationBar() {
  const { scrollY } = useScroll()
  const [currentDate, setCurrentDate] = useState("")

  useEffect(() => {
    const now = new Date()
    setCurrentDate(
      now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    )
  }, [])

  const titleSize = useTransform(scrollY, [0, 100], [34, 20])
  const headerPadding = useTransform(scrollY, [0, 100], [32, 16])
  const bgOpacity = useTransform(scrollY, [0, 60], [0, 0.8])

  return (
    <motion.header
      style={{ paddingTop: headerPadding, paddingBottom: headerPadding }}
      className="sticky top-0 z-50 px-6 lg:px-8"
    >
      <motion.div
        className="absolute inset-0 backdrop-blur-xl border-b border-[var(--glass-border)]"
        style={{ opacity: bgOpacity, backgroundColor: "var(--glass-bg)" }}
      />
      <div className="relative flex items-center justify-between max-w-6xl mx-auto">
        <div>
          <motion.h1
            style={{ fontSize: titleSize }}
            className="font-semibold tracking-tight text-foreground"
          >
            Today
          </motion.h1>
          <p className="text-sm text-muted-foreground mt-0.5">{currentDate}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex items-center justify-center w-10 h-10 rounded-full glass-card transition-colors hover:bg-[var(--apple-blue-light)]"
          >
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--apple-red)]" />
          </button>
          <button
            type="button"
            aria-label="Calendar"
            className="flex items-center justify-center w-10 h-10 rounded-full glass-card transition-colors hover:bg-[var(--apple-blue-light)]"
          >
            <Calendar className="w-5 h-5 text-foreground" />
          </button>
          <button
            type="button"
            aria-label="Settings"
            className="flex items-center justify-center w-10 h-10 rounded-full glass-card transition-colors hover:bg-[var(--apple-blue-light)]"
          >
            <Settings className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
