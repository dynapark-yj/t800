"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Check } from "lucide-react"

interface CustomCheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  priority?: "A" | "B" | "C"
}

const priorityColors = {
  A: "bg-[var(--apple-blue)] border-[var(--apple-blue)]",
  B: "bg-[var(--apple-orange)] border-[var(--apple-orange)]",
  C: "bg-[var(--apple-green)] border-[var(--apple-green)]",
}

export function CustomCheckbox({ checked, onChange, priority = "A" }: CustomCheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`
        relative flex items-center justify-center w-6 h-6 rounded-lg border-2
        transition-colors duration-200 cursor-pointer shrink-0
        ${checked ? priorityColors[priority] : "border-[hsl(var(--border))] bg-transparent"}
      `}
    >
      <AnimatePresence>
        {checked && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
          >
            <Check className="w-3.5 h-3.5 text-[hsl(var(--primary-foreground))]" strokeWidth={3} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
