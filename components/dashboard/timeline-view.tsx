"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, MapPin, Users, Video, Coffee, FileText, Dumbbell } from "lucide-react"

interface TimeSlot {
  id: string
  time: string
  title: string
  subtitle?: string
  type: "meeting" | "focus" | "break" | "personal"
  duration: string
  icon: React.ReactNode
}

const typeStyles = {
  meeting: "border-l-[var(--apple-blue)] bg-[var(--apple-blue-light)]",
  focus: "border-l-[var(--apple-orange)] bg-[rgba(255,149,0,0.06)]",
  break: "border-l-[var(--apple-green)] bg-[rgba(52,199,89,0.06)]",
  personal: "border-l-[rgba(142,142,147,0.6)] bg-[rgba(142,142,147,0.06)]",
}

const timeSlots: TimeSlot[] = [
  {
    id: "1",
    time: "7:00 AM",
    title: "Morning Routine & Planning",
    subtitle: "Review daily goals",
    type: "personal",
    duration: "1h",
    icon: <Coffee className="w-4 h-4" />,
  },
  {
    id: "2",
    time: "8:00 AM",
    title: "Deep Work: Strategic Planning",
    subtitle: "Q3 roadmap review",
    type: "focus",
    duration: "2h",
    icon: <FileText className="w-4 h-4" />,
  },
  {
    id: "3",
    time: "10:00 AM",
    title: "Team Standup",
    subtitle: "Zoom - Weekly sync",
    type: "meeting",
    duration: "30m",
    icon: <Video className="w-4 h-4" />,
  },
  {
    id: "4",
    time: "10:30 AM",
    title: "1:1 with Sarah",
    subtitle: "Conference Room B",
    type: "meeting",
    duration: "45m",
    icon: <Users className="w-4 h-4" />,
  },
  {
    id: "5",
    time: "12:00 PM",
    title: "Lunch & Walk",
    type: "break",
    duration: "1h",
    icon: <Coffee className="w-4 h-4" />,
  },
  {
    id: "6",
    time: "1:00 PM",
    title: "Client Presentation",
    subtitle: "Main boardroom",
    type: "meeting",
    duration: "1.5h",
    icon: <MapPin className="w-4 h-4" />,
  },
  {
    id: "7",
    time: "3:00 PM",
    title: "Deep Work: Budget Proposal",
    subtitle: "Focus time - no interruptions",
    type: "focus",
    duration: "2h",
    icon: <FileText className="w-4 h-4" />,
  },
  {
    id: "8",
    time: "5:30 PM",
    title: "Exercise",
    subtitle: "Gym session",
    type: "personal",
    duration: "1h",
    icon: <Dumbbell className="w-4 h-4" />,
  },
]

export function TimelineView() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  // Determine "current" time slot (simulate 10 AM for demo)
  const currentHour = 10
  const getCurrentSlotIndex = () => {
    const hours = [7, 8, 10, 10.5, 12, 13, 15, 17.5]
    let idx = 0
    for (let i = 0; i < hours.length; i++) {
      if (currentHour >= hours[i]) idx = i
    }
    return idx
  }
  const currentIndex = getCurrentSlotIndex()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Schedule</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {timeSlots.length} events today
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span>Now: 10:00 AM</span>
        </div>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[52px] top-0 bottom-0 w-[2px] bg-border rounded-full" />

        {/* Current time indicator */}
        <motion.div
          className="absolute left-[44px] w-[18px] h-[18px] rounded-full bg-[var(--apple-blue)] border-[3px] border-background z-10"
          style={{ top: `${currentIndex * 80 + 12}px` }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        />

        <div className="space-y-1">
          {timeSlots.map((slot, index) => {
            const isCurrent = index === currentIndex
            const isPast = index < currentIndex

            return (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index, duration: 0.3 }}
                className="relative flex items-start gap-4 group"
              >
                {/* Time label */}
                <span
                  className={`w-[44px] text-xs font-medium pt-3 text-right shrink-0 ${
                    isCurrent ? "text-[var(--apple-blue)]" : isPast ? "text-muted-foreground/50" : "text-muted-foreground"
                  }`}
                >
                  {slot.time.replace(" AM", "").replace(" PM", "")}
                  <span className="block text-[10px]">
                    {slot.time.includes("AM") ? "AM" : "PM"}
                  </span>
                </span>

                {/* Timeline dot */}
                <div className="relative shrink-0 mt-4">
                  <div
                    className={`w-2.5 h-2.5 rounded-full border-2 ${
                      isCurrent
                        ? "border-[var(--apple-blue)] bg-[var(--apple-blue)]"
                        : isPast
                          ? "border-muted-foreground/30 bg-muted-foreground/30"
                          : "border-border bg-background"
                    }`}
                  />
                </div>

                {/* Event card */}
                <button
                  type="button"
                  onClick={() => setExpandedId(expandedId === slot.id ? null : slot.id)}
                  className={`
                    flex-1 p-3 rounded-xl border-l-[3px] text-left
                    transition-all duration-200 cursor-pointer
                    ${typeStyles[slot.type]}
                    ${isPast ? "opacity-50" : ""}
                    ${isCurrent ? "ring-1 ring-[var(--apple-blue)]/20" : ""}
                    hover:translate-y-[-1px]
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{slot.icon}</span>
                      <span className={`text-sm font-medium ${isPast ? "text-muted-foreground" : "text-foreground"}`}>
                        {slot.title}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-md bg-secondary/50">
                      {slot.duration}
                    </span>
                  </div>
                  <AnimatePresence>
                    {(slot.subtitle || expandedId === slot.id) && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="text-xs text-muted-foreground mt-1 ml-6"
                      >
                        {slot.subtitle}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
