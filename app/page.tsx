"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { NavigationBar } from "@/components/dashboard/navigation-bar"
import { DailyQuote } from "@/components/dashboard/daily-quote"
import { PriorityMatrix } from "@/components/dashboard/priority-matrix"
import { TimelineView } from "@/components/dashboard/timeline-view"
import { FloatingActionButton } from "@/components/dashboard/floating-action-button"
import { ViewTabs } from "@/components/dashboard/view-tabs"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { WeeklyView } from "@/components/dashboard/weekly-view"
import { ValuesView } from "@/components/dashboard/values-view"

export default function Page() {
  const [activeTab, setActiveTab] = useState("daily")

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main className="max-w-6xl mx-auto px-6 lg:px-8 pb-32">
        {/* Tab switcher */}
        <div className="py-6">
          <ViewTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Tab content with spring animation */}
        <AnimatePresence mode="wait">
          {activeTab === "daily" && (
            <motion.div
              key="daily"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="space-y-6"
            >
              {/* Daily quote */}
              <DailyQuote />

              {/* Stats row */}
              <StatsCards />

              {/* Main content: priority matrix + timeline */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3">
                  <PriorityMatrix />
                </div>
                <div className="lg:col-span-2">
                  <TimelineView />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "weekly" && (
            <motion.div
              key="weekly"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <WeeklyView />
            </motion.div>
          )}

          {activeTab === "values" && (
            <motion.div
              key="values"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <ValuesView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <FloatingActionButton />
    </div>
  )
}
