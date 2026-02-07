"use client"

import { motion } from "framer-motion"
import { Heart, Compass, Star, Shield, Lightbulb, Users } from "lucide-react"

const coreValues = [
  {
    icon: Heart,
    title: "Integrity",
    description: "Act with honesty and honor in all situations, even when no one is watching.",
    color: "var(--apple-red)",
    bg: "rgba(255,59,48,0.08)",
  },
  {
    icon: Compass,
    title: "Purpose",
    description: "Align daily actions with long-term mission and life goals.",
    color: "var(--apple-blue)",
    bg: "var(--apple-blue-light)",
  },
  {
    icon: Star,
    title: "Excellence",
    description: "Pursue mastery and continuous improvement in all endeavors.",
    color: "var(--apple-orange)",
    bg: "rgba(255,149,0,0.08)",
  },
  {
    icon: Shield,
    title: "Discipline",
    description: "Maintain consistent habits and routines that support growth.",
    color: "var(--apple-green)",
    bg: "rgba(52,199,89,0.08)",
  },
  {
    icon: Lightbulb,
    title: "Growth",
    description: "Embrace learning opportunities and step outside comfort zones.",
    color: "var(--apple-orange)",
    bg: "rgba(255,149,0,0.08)",
  },
  {
    icon: Users,
    title: "Service",
    description: "Contribute meaningfully to the well-being of others and community.",
    color: "var(--apple-blue)",
    bg: "var(--apple-blue-light)",
  },
]

const roles = [
  { role: "Leader", goal: "Inspire and empower my team to achieve their best work." },
  { role: "Partner", goal: "Be present, supportive, and intentional in relationships." },
  { role: "Learner", goal: "Read 24 books this year and apply key lessons." },
  { role: "Health", goal: "Exercise 5 days a week and maintain mindful eating habits." },
]

export function ValuesView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Personal Mission Statement */}
      <div className="glass-card p-8 text-center">
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-medium">
          Personal Mission Statement
        </p>
        <p className="font-serif text-xl lg:text-2xl leading-relaxed text-foreground text-balance">
          To live with purpose and integrity, empowering others through servant leadership while pursuing
          continuous growth and leaving a lasting positive impact on my community and profession.
        </p>
      </div>

      {/* Core Values */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-5">Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="p-5 rounded-2xl transition-all duration-200 hover:translate-y-[-2px]"
              style={{ backgroundColor: value.bg }}
            >
              <value.icon className="w-6 h-6 mb-3" style={{ color: value.color }} />
              <h3 className="text-sm font-semibold text-foreground mb-1">{value.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Life Roles & Goals */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-5">Life Roles & Goals</h2>
        <div className="space-y-3">
          {roles.map((item, index) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4 p-4 rounded-xl hover:bg-secondary/30 transition-colors"
            >
              <span className="shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--apple-blue-light)] text-[var(--apple-blue)] text-sm font-bold">
                {item.role.charAt(0)}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{item.role}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.goal}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
