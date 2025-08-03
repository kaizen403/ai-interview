"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Check, X, AlertTriangle } from "lucide-react"

const comparisonData = [
  {
    feature: "Joins meeting",
    Saleslift: { status: "check", text: "As speaking rep" },
    cluely: { status: "x", text: "Silent overlay only" },
  },
  {
    feature: "Talks to prospect",
    Saleslift: { status: "check", text: "Yes" },
    cluely: { status: "x", text: "No" },
  },
  {
    feature: "Tailored prompts",
    Saleslift: { status: "check", text: "Context-aware" },
    cluely: { status: "warning", text: "Generic" },
  },
  {
    feature: "Model limits",
    Saleslift: { status: "check", text: "Unlimited*" },
    cluely: { status: "x", text: "5 daily on Free" },
  },

]

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case "check":
      return <Check className="h-5 w-5 text-green-600" />
    case "x":
      return <X className="h-5 w-5 text-red-600" />
    case "warning":
      return <AlertTriangle className="h-5 w-5 text-yellow-600" />
    default:
      return null
  }
}

export default function Comparison() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="comparison" className="ocean-bg py-16 md:py-24 relative overflow-hidden" ref={ref}>
      {/* Different shade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#003E73]/40 via-[#002B4C]/25 to-[#00172B]/10"></div>
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-4">Cluely vs Saleslift</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            See how Saleslift compares to traditional meeting assistants
          </p>
        </motion.div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-3 bg-white/20 backdrop-blur-sm p-4 font-semibold text-white">
            <div></div>
            <div className="text-center">
              <span className="text-blue-300 font-bold">Saleslift</span>
            </div>
            <div className="text-center">Cluely</div>
          </div>

          {comparisonData.map((row, index) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
                delay: index * 0.1,
              }}
              className="grid grid-cols-3 p-4 border-b border-white/20 last:border-b-0 hover:bg-white/10 transition-colors duration-200"
            >
              <div className="font-medium text-white">{row.feature}</div>
              <div className="flex items-center justify-center gap-2">
                <StatusIcon status={row.Saleslift.status} />
                <span className="text-sm text-white/80">{row.Saleslift.text}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <StatusIcon status={row.cluely.status} />
                <span className="text-sm text-white/80">{row.cluely.text}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.8 }}
          className="text-sm text-white/60 mt-4 text-center"
        >
          *"Unlimited" within fair-use policy on Pro & Team tiers.
        </motion.p>
      </div>
    </section>
  )
}
