"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, X, CheckSquare, CalendarPlus, StickyNote } from "lucide-react"

const actions = [
  { id: "task", label: "New Task", icon: CheckSquare, color: "var(--apple-blue)" },
  { id: "appointment", label: "Appointment", icon: CalendarPlus, color: "var(--apple-orange)" },
  { id: "note", label: "Quick Note", icon: StickyNote, color: "var(--apple-green)" },
]

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/5 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            {/* Action items */}
            <div className="relative z-10 flex flex-col items-end gap-2.5">
              {actions.map((action, index) => (
                <motion.button
                  key={action.id}
                  type="button"
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 25,
                    delay: (actions.length - 1 - index) * 0.05,
                  }}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 pl-4 pr-3 py-2.5 glass-card glass-card-hover group"
                >
                  <span className="text-sm font-medium text-foreground whitespace-nowrap">
                    {action.label}
                  </span>
                  <span
                    className="flex items-center justify-center w-10 h-10 rounded-2xl text-[hsl(var(--primary-foreground))]"
                    style={{ backgroundColor: action.color }}
                  >
                    <action.icon className="w-5 h-5" />
                  </span>
                </motion.button>
              ))}
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        type="button"
        aria-label={isOpen ? "Close menu" : "Add new item"}
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-[var(--apple-blue)] text-[hsl(var(--primary-foreground))] shadow-lg shadow-[rgba(0,122,255,0.3)]"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
        </motion.div>
      </motion.button>
    </div>
  )
}
