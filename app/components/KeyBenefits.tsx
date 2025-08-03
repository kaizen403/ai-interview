"use client"
import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

type Benefit = {
  title: string;
  description: string;
  pattern?: string;
  shape?: string;
};

const benefits: Benefit[] = [
  { title: "Accepts the invite", description: "Joins as your rep, runs the call end-to-end." },
  { title: "Two-way conversation", description: "Powered by advanced voice + generative AI." },
  { title: 'Reframes "not interested"', description: "Handles objections with proven playbooks." },
  { title: "Instantly show slides", description: "PDFs or demo links on request." },
  { title: "Real-time transcript", description: "Summary → CRM + follow-up tasks." },
  { title: "Unlimited AI reps", description: "No hiring, no time-zone gaps." },
]

export default function KeyBenefits() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} className="ocean-bg py-6 md:py-10 mb-8 md:mb-12 relative overflow-hidden">
      {/* Subtle darker overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00172B]/15 via-[#002B4C]/35 to-[#003E73]/60"></div>
      {/* Curvy background lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large curved lines */}
        <svg className="absolute w-full h-full opacity-15" viewBox="0 0 1200 800" fill="none">
          <path
            d="M0,400 Q300,200 600,400 T1200,400"
            stroke="#1E3A8A"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M0,500 Q400,300 800,500 T1200,500"
            stroke="#3B82F6"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M0,300 Q200,100 500,300 T1000,300 T1200,300"
            stroke="#60A5FA"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M0,600 Q600,400 1200,600"
            stroke="#1E40AF"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        
        {/* More decorative curves around the content */}
        <div className="absolute top-10 left-5 w-40 h-40 opacity-25">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M0,50 Q25,25 50,50 T100,50" stroke="#1E3A8A" strokeWidth="2" fill="none" />
            <path d="M0,30 Q50,10 100,30" stroke="#3B82F6" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
        <div className="absolute bottom-10 right-5 w-36 h-36 opacity-20">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M0,50 Q25,25 50,50 T100,50" stroke="#3B82F6" strokeWidth="2" fill="none" />
            <path d="M0,70 Q50,90 100,70" stroke="#60A5FA" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
        <div className="absolute top-1/3 left-1/3 w-28 h-28 opacity-18">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M0,50 Q25,25 50,50 T100,50" stroke="#60A5FA" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
        <div className="absolute bottom-1/3 right-1/4 w-32 h-32 opacity-22">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M0,50 Q25,25 50,50 T100,50" stroke="#1E40AF" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/6 w-24 h-24 opacity-16">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M0,50 Q25,25 50,50 T100,50" stroke="#3B82F6" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
        <div className="absolute bottom-1/4 left-1/6 w-20 h-20 opacity-14">
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M0,50 Q25,25 50,50 T100,50" stroke="#60A5FA" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center text-3xl md:text-4xl font-light mb-4"
        >
          Key Benefits
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.75 } : undefined}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center text-base font-light max-w-xl mx-auto mb-6"
        >
          Saleslift streamlines every sales call with elegant, AI-powered automation.
        </motion.p>

        {/* bento box grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 max-w-4xl mx-auto py-4">
          {benefits.map(({ title, description, pattern, shape }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              whileHover={{ 
                y: -6,
                transition: { duration: 0.3 }
              }}
              className="relative aspect-[3/2] group"
            >
              {/* main minimal card */}
              <div className={`relative h-full backdrop-blur-xl border-r border-b border-white/10 shadow-2xl group-hover:shadow-3xl transition-all duration-500 overflow-hidden ${
                idx % 3 === 2 ? 'border-r-0' : '' // Remove right border for last column
              } ${
                idx >= benefits.length - 3 ? 'border-b-0' : '' // Remove bottom border for last row
              }`}
                   style={{
                     background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.08) 100%)",
                     boxShadow: "0 8px 32px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.1)",
                   }}
              >
                {/* geometric pattern overlay */}
                <div className="absolute top-4 right-4 w-12 h-12 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                  {pattern === "dots" && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <circle cx="12" cy="12" r="2" fill="currentColor"/>
                      <circle cx="24" cy="12" r="2" fill="currentColor"/>
                      <circle cx="36" cy="12" r="2" fill="currentColor"/>
                      <circle cx="12" cy="24" r="2" fill="currentColor"/>
                      <circle cx="24" cy="24" r="2" fill="currentColor"/>
                      <circle cx="36" cy="24" r="2" fill="currentColor"/>
                      <circle cx="12" cy="36" r="2" fill="currentColor"/>
                      <circle cx="24" cy="36" r="2" fill="currentColor"/>
                      <circle cx="36" cy="36" r="2" fill="currentColor"/>
                    </svg>
                  )}
                  {pattern === "lines" && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <path d="M8 12 L40 12" stroke="currentColor" strokeWidth="2"/>
                      <path d="M8 20 L40 20" stroke="currentColor" strokeWidth="2"/>
                      <path d="M8 28 L40 28" stroke="currentColor" strokeWidth="2"/>
                      <path d="M8 36 L40 36" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  )}
                  {pattern === "grid" && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <path d="M8 8 L8 40 L40 40 L40 8 L8 8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                      <path d="M16 8 L16 40" stroke="currentColor" strokeWidth="1"/>
                      <path d="M24 8 L24 40" stroke="currentColor" strokeWidth="1"/>
                      <path d="M32 8 L32 40" stroke="currentColor" strokeWidth="1"/>
                      <path d="M8 16 L40 16" stroke="currentColor" strokeWidth="1"/>
                      <path d="M8 24 L40 24" stroke="currentColor" strokeWidth="1"/>
                      <path d="M8 32 L40 32" stroke="currentColor" strokeWidth="1"/>
                    </svg>
                  )}
                  {pattern === "waves" && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <path d="M8 24 Q16 16 24 24 T40 24" stroke="currentColor" strokeWidth="2" fill="none"/>
                      <path d="M8 32 Q16 24 24 32 T40 32" stroke="currentColor" strokeWidth="2" fill="none"/>
                    </svg>
                  )}
                  {pattern === "spiral" && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <path d="M24 8 Q32 16 24 24 Q16 32 24 40" stroke="currentColor" strokeWidth="2" fill="none"/>
                    </svg>
                  )}
                  {pattern === "mesh" && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <path d="M8 8 L40 40" stroke="currentColor" strokeWidth="1"/>
                      <path d="M40 8 L8 40" stroke="currentColor" strokeWidth="1"/>
                      <path d="M24 8 L24 40" stroke="currentColor" strokeWidth="1"/>
                      <path d="M8 24 L40 24" stroke="currentColor" strokeWidth="1"/>
                    </svg>
                  )}
                </div>
                
                {/* shape indicator */}
                <div className="absolute top-4 left-4 w-6 h-6 opacity-30 group-hover:opacity-60 transition-opacity duration-300">
                  {shape === "hexagon" && (
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M6 2 L18 2 L21 12 L18 22 L6 22 L3 12 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  )}
                  {shape === "circle" && (
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  )}
                  {shape === "diamond" && (
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 2 L22 12 L12 22 L2 12 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  )}
                  {shape === "triangle" && (
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 2 L22 20 L2 20 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  )}
                  {shape === "square" && (
                    <svg viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  )}
                  {shape === "star" && (
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 2 L15.09 8.26 L22 9 L17 14.74 L18.18 22 L12 18.77 L5.82 22 L7 14.74 L2 9 L8.91 8.26 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  )}
                </div>
                
                {/* subtle corner line */}
                <div className="absolute bottom-0 right-0 w-16 h-16 opacity-20">
                  <svg viewBox="0 0 64 64" fill="none">
                    <path d="M0 64 L64 64 L64 0" stroke="currentColor" strokeWidth="1" fill="none"/>
                  </svg>
                </div>
                
                {/* content */}
                <div className="flex flex-col justify-center items-center h-full px-4 py-6 text-center relative z-10">
                  <h3 className="text-base md:text-lg font-medium mb-2 leading-tight text-white/90 group-hover:text-white transition-colors duration-300">
                    {title}
                  </h3>
                  <p className="text-xs md:text-sm opacity-70 leading-relaxed text-white/70 group-hover:text-white/80 transition-colors duration-300">
                    {description}
                  </p>
                </div>
                
                {/* subtle hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-white/5"/>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
