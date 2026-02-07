"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const weekData = [
  { day: "Mon", tasks: 8, completed: 7, date: 3 },
  { day: "Tue", tasks: 6, completed: 6, date: 4 },
  { day: "Wed", tasks: 9, completed: 8, date: 5 },
  { day: "Thu", tasks: 7, completed: 5, date: 6 },
  { day: "Fri", tasks: 10, completed: 4, date: 7, isToday: true },
  { day: "Sat", tasks: 3, completed: 0, date: 8 },
  { day: "Sun", tasks: 2, completed: 0, date: 9 },
]

export function WeeklyView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Week overview */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-6">This Week</h2>
        <div className="grid grid-cols-7 gap-3">
          {weekData.map((day, index) => {
            const completion = day.tasks > 0 ? (day.completed / day.tasks) * 100 : 0
            return (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-colors ${
                  day.isToday ? "bg-[var(--apple-blue-light)] ring-1 ring-[var(--apple-blue)]/20" : "hover:bg-secondary/40"
                }`}
              >
                <span className={`text-xs font-medium ${day.isToday ? "text-[var(--apple-blue)]" : "text-muted-foreground"}`}>
                  {day.day}
                </span>
                <span className={`text-lg font-bold ${day.isToday ? "text-[var(--apple-blue)]" : "text-foreground"}`}>
                  {day.date}
                </span>
                {/* Mini progress ring */}
                <div className="relative w-10 h-10">
                  <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15" fill="none" stroke="hsl(var(--border))" strokeWidth="3" />
                    <motion.circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke={day.isToday ? "var(--apple-blue)" : completion === 100 ? "var(--apple-green)" : "var(--apple-gray)"}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={`${completion * 0.94} 100`}
                      initial={{ strokeDasharray: "0 100" }}
                      animate={{ strokeDasharray: `${completion * 0.94} 100` }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-foreground">
                    {day.completed}
                  </span>
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {day.completed}/{day.tasks}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Weekly goals */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Weekly Goals</h2>
        <div className="space-y-3">
          {[
            { text: "Complete quarterly review presentation", done: true },
            { text: "Read 3 chapters of leadership book", done: true },
            { text: "Finalize budget allocations for Q3", done: false },
            { text: "Schedule all 1:1s for next week", done: false },
          ].map((goal, index) => (
            <motion.div
              key={goal.text}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-3 rounded-xl ${goal.done ? "opacity-60" : ""}`}
            >
              <CheckCircle2
                className={`w-5 h-5 shrink-0 ${goal.done ? "text-[var(--apple-green)]" : "text-border"}`}
                fill={goal.done ? "var(--apple-green)" : "none"}
                strokeWidth={goal.done ? 0 : 2}
              />
              <span className={`text-sm ${goal.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                {goal.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
