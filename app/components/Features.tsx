"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Bot, MessageSquare, Shield, Share, FileText, Clock } from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "Autonomous Host",
    description: "Joins and runs the meeting end-to-end, no human required.",
    size: "large",
  },
  {
    icon: MessageSquare,
    title: "Human-Like Conversation",
    description: "Speaks naturally, answers questions, adapts in real time.",
    size: "small",
  },
  {
    icon: Shield,
    title: "Smart Objection Handling",
    description: "Turns 'no' into 'yes' with proven rebuttals.",
    size: "small",
  },
  {
    icon: Share,
    title: "Instant Deck & Doc Sharing",
    description: "Displays slides or drops PDFs on cue—zero scramble.",
    size: "medium",
  },
  {
    icon: FileText,
    title: "Auto Notes + CRM Sync",
    description: "Real-time transcript, instant summary, CRM tasks.",
    size: "medium",
  },
  {
    icon: Clock,
    title: "24/7 Infinite Scale",
    description: "Deploy unlimited AI reps worldwide—no hiring gaps.",
    size: "large",
  },
]

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" className="py-16 md:py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Features</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to transform your sales meetings with AI
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 h-[600px] md:h-[400px]">
          {/* Autonomous Host - Large (spans 2x2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0 * 0.3 }}
            className="col-span-2 row-span-2 group"
          >
            <div className="h-full p-6 rounded-2xl bg-gray-50 border border-gray-200 hover:border-gray-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="mb-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-300">
                  <Bot className="h-5 w-5 text-gray-700" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{features[0].title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-1">{features[0].description}</p>
            </div>
          </motion.div>

          {/* Human-Like Conversation - Small */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 1 * 0.3 }}
            className="col-span-1 row-span-1 group"
          >
            <div className="h-full p-4 rounded-2xl bg-gray-50 border border-gray-200 hover:border-gray-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="mb-3">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-300">
                  <MessageSquare className="h-4 w-4 text-gray-700" />
                </div>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">{features[1].title}</h3>
              <p className="text-gray-600 text-xs leading-relaxed flex-1">{features[1].description}</p>
            </div>
          </motion.div>

          {/* Smart Objection Handling - Small */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 2 * 0.3 }}
            className="col-span-1 row-span-1 group"
          >
            <div className="h-full p-4 rounded-2xl bg-gray-50 border border-gray-200 hover:border-gray-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="mb-3">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-300">
                  <Shield className="h-4 w-4 text-gray-700" />
                </div>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">{features[2].title}</h3>
              <p className="text-gray-600 text-xs leading-relaxed flex-1">{features[2].description}</p>
            </div>
          </motion.div>

          {/* Instant Deck & Doc Sharing - Medium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 3 * 0.3 }}
            className="col-span-1 row-span-1 group"
          >
            <div className="h-full p-4 rounded-2xl bg-gray-50 border border-gray-200 hover:border-gray-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="mb-3">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-300">
                  <Share className="h-4 w-4 text-gray-700" />
                </div>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">{features[3].title}</h3>
              <p className="text-gray-600 text-xs leading-relaxed flex-1">{features[3].description}</p>
            </div>
          </motion.div>

          {/* Auto Notes + CRM Sync - Medium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 4 * 0.3 }}
            className="col-span-1 row-span-1 group"
          >
            <div className="h-full p-4 rounded-2xl bg-gray-50 border border-gray-200 hover:border-gray-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="mb-3">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-300">
                  <FileText className="h-4 w-4 text-gray-700" />
                </div>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">{features[4].title}</h3>
              <p className="text-gray-600 text-xs leading-relaxed flex-1">{features[4].description}</p>
            </div>
          </motion.div>

          {/* 24/7 Infinite Scale - Large (spans 2x1) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 5 * 0.3 }}
            className="col-span-2 row-span-1 group"
          >
            <div className="h-full p-4 rounded-2xl bg-gray-50 border border-gray-200 hover:border-gray-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="mb-3">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-300">
                  <Clock className="h-4 w-4 text-gray-700" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{features[5].title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-1">{features[5].description}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
