"use client"

import { motion } from "framer-motion"

interface ViewTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = [
  { id: "daily", label: "Daily" },
  { id: "weekly", label: "Weekly" },
  { id: "values", label: "Values" },
]

export function ViewTabs({ activeTab, onTabChange }: ViewTabsProps) {
  return (
    <div className="flex items-center gap-1 p-1.5 glass-card w-fit mx-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={`
            relative px-6 py-2 text-sm font-medium rounded-2xl transition-colors
            ${activeTab === tab.id ? "text-[hsl(var(--primary-foreground))]" : "text-muted-foreground hover:text-foreground"}
          `}
        >
          {activeTab === tab.id && (
            <motion.div
              layoutId="active-tab"
              className="absolute inset-0 rounded-2xl bg-[var(--apple-blue)]"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{tab.label}</span>
        </button>
      ))}
    </div>
  )
}
