"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { GripVertical, Trash2 } from "lucide-react"
import { CustomCheckbox } from "./custom-checkbox"

type Priority = "A" | "B" | "C"

interface Task {
  id: string
  text: string
  priority: Priority
  completed: boolean
  order: number
}

const priorityConfig = {
  A: {
    label: "Critical",
    color: "text-[var(--apple-blue)]",
    bg: "bg-[var(--apple-blue-light)]",
    glow: "shadow-[0_0_20px_rgba(0,122,255,0.15)]",
    dot: "bg-[var(--apple-blue)]",
  },
  B: {
    label: "Important",
    color: "text-[var(--apple-orange)]",
    bg: "bg-[rgba(255,149,0,0.1)]",
    glow: "",
    dot: "bg-[var(--apple-orange)]",
  },
  C: {
    label: "Nice to Do",
    color: "text-[var(--apple-green)]",
    bg: "bg-[rgba(52,199,89,0.1)]",
    glow: "",
    dot: "bg-[var(--apple-green)]",
  },
}

const initialTasks: Task[] = [
  { id: "1", text: "Review quarterly goals and update personal mission statement", priority: "A", completed: false, order: 1 },
  { id: "2", text: "Prepare presentation for leadership meeting", priority: "A", completed: false, order: 2 },
  { id: "3", text: "Complete budget proposal for next fiscal year", priority: "A", completed: true, order: 3 },
  { id: "4", text: "Schedule one-on-one meetings with team members", priority: "B", completed: false, order: 1 },
  { id: "5", text: "Read chapter 5 of leadership book", priority: "B", completed: false, order: 2 },
  { id: "6", text: "Update professional development log", priority: "C", completed: false, order: 1 },
  { id: "7", text: "Organize desk and filing system", priority: "C", completed: true, order: 2 },
]

export function PriorityMatrix() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [activeFilter, setActiveFilter] = useState<Priority | "ALL">("ALL")

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const filteredTasks =
    activeFilter === "ALL"
      ? tasks
      : tasks.filter((t) => t.priority === activeFilter)

  const priorities: (Priority | "ALL")[] = ["ALL", "A", "B", "C"]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Priority Tasks</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {tasks.filter((t) => t.completed).length} of {tasks.length} completed
          </p>
        </div>
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-secondary/60">
          {priorities.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setActiveFilter(p)}
              className={`
                relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors
                ${activeFilter === p ? "text-[hsl(var(--primary-foreground))]" : "text-muted-foreground hover:text-foreground"}
              `}
            >
              {activeFilter === p && (
                <motion.div
                  layoutId="priority-filter"
                  className="absolute inset-0 rounded-lg bg-[var(--apple-blue)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                {p === "ALL" ? "All" : `${p} - ${priorityConfig[p].label}`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full bg-secondary/60 mb-6 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[var(--apple-blue)]"
          initial={{ width: 0 }}
          animate={{
            width: `${(tasks.filter((t) => t.completed).length / tasks.length) * 100}%`,
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => {
            const config = priorityConfig[task.priority]
            return (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, x: -20 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className={`
                  group flex items-center gap-4 p-4 rounded-2xl
                  transition-all duration-200 cursor-default
                  ${task.priority === "A" && !task.completed ? config.glow : ""}
                  ${task.completed ? "opacity-60" : "hover:bg-secondary/40"}
                `}
              >
                <CustomCheckbox
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  priority={task.priority}
                />
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span
                    className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-semibold ${config.color} ${config.bg}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                    {task.priority}
                    {task.order}
                  </span>
                  <span
                    className={`text-sm text-foreground truncate ${task.completed ? "line-through text-muted-foreground" : ""}`}
                  >
                    {task.text}
                  </span>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    aria-label="Drag to reorder"
                    className="p-1.5 rounded-lg hover:bg-secondary/60 text-muted-foreground transition-colors cursor-grab"
                  >
                    <GripVertical className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete task"
                    onClick={() => deleteTask(task.id)}
                    className="p-1.5 rounded-lg hover:bg-[rgba(255,59,48,0.1)] text-muted-foreground hover:text-[var(--apple-red)] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
