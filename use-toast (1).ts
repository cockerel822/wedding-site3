"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background pattern */}
      <motion.div 
        className="absolute inset-0 bg-floral-pattern opacity-40"
        style={{ y }}
      />
      
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 rounded-full opacity-20"
            style={{
              background: `radial-gradient(circle, rgba(201,160,108,0.3) 0%, transparent 70%)`,
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
      
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Decorative top element */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-8"
          >
            <svg className="w-24 h-12 mx-auto text-primary/60" viewBox="0 0 100 50" fill="none">
              <path d="M10 25 Q30 5 50 25 T90 25" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M25 20 Q35 10 50 20 T75 20" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5" />
              <circle cx="50" cy="25" r="3" fill="currentColor" />
            </svg>
          </motion.div>

          {/* Main card */}
          <motion.div 
            className="relative bg-card/80 backdrop-blur-xl rounded-[3rem] p-8 md:p-12 lg:p-16 border border-primary/30 shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            whileHover={{ boxShadow: "0 25px 60px rgba(201,160,108,0.15)" }}
          >
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-primary/30 rounded-tl-2xl" />
            <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-primary/30 rounded-tr-2xl" />
            <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-primary/30 rounded-bl-2xl" />
            <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-primary/30 rounded-br-2xl" />
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-script text-2xl md:text-3xl text-primary mb-4"
            >
              Приглашение на свадьбу
            </motion.p>
            
            <motion.h1 
              className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-wide text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <span className="inline-block">А</span>
              <motion.span 
                className="inline-block text-primary mx-2 md:mx-4"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                &
              </motion.span>
              <span className="inline-block">Д</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="relative inline-block"
            >
              <p className="font-serif text-3xl md:text-5xl lg:text-6xl font-semibold text-foreground tracking-wider animate-glow">
                22 августа 2026
              </p>
              <motion.div 
                className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
              />
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="font-serif text-lg md:text-xl text-muted-foreground mt-6"
            >
              Андрей и Дарья
            </motion.p>
          </motion.div>
          
          {/* Decorative bottom element */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-8"
          >
            <svg className="w-24 h-12 mx-auto text-primary/60 rotate-180" viewBox="0 0 100 50" fill="none">
              <path d="M10 25 Q30 5 50 25 T90 25" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M25 20 Q35 10 50 20 T75 20" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5" />
              <circle cx="50" cy="25" r="3" fill="currentColor" />
            </svg>
          </motion.div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-primary/40 flex justify-center pt-2"
          >
            <motion.div 
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
