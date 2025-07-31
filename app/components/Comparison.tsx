"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Check, X, AlertTriangle } from "lucide-react"

const comparisonData = [
  {
    feature: "Joins meeting",
    rixie: { status: "check", text: "As speaking rep" },
    cluely: { status: "x", text: "Silent overlay only" },
  },
  {
    feature: "Talks to prospect",
    rixie: { status: "check", text: "Yes" },
    cluely: { status: "x", text: "No" },
  },
  {
    feature: "Tailored prompts",
    rixie: { status: "check", text: "Context-aware" },
    cluely: { status: "warning", text: "Generic" },
  },
  {
    feature: "Model limits",
    rixie: { status: "check", text: "Unlimited*" },
    cluely: { status: "x", text: "5 daily on Free" },
  },
  {
    feature: "Price / Team plan",
    rixie: { status: "check", text: "$49 / 5 users" },
    cluely: { status: "x", text: "$200 / team" },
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
    <section id="comparison" className="py-16 md:py-24 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cluely vs Rixie</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how Rixie compares to traditional meeting assistants
          </p>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-3 bg-gray-100 p-4 font-semibold text-gray-900">
            <div></div>
            <div className="text-center">
              <span className="text-blue-600 font-bold">Rixie</span>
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
              className="grid grid-cols-3 p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="font-medium text-gray-900">{row.feature}</div>
              <div className="flex items-center justify-center gap-2">
                <StatusIcon status={row.rixie.status} />
                <span className="text-sm text-gray-700">{row.rixie.text}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <StatusIcon status={row.cluely.status} />
                <span className="text-sm text-gray-700">{row.cluely.text}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.8 }}
          className="text-sm text-gray-600 mt-4 text-center"
        >
          *"Unlimited" within fair-use policy on Pro & Team tiers.
        </motion.p>
      </div>
    </section>
  )
}
