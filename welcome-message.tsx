"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-4 bg-foreground/95 text-background relative overflow-hidden">
      {/* Decorative overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center relative"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-flex items-center justify-center mb-6"
        >
          <Heart className="w-8 h-8 text-primary fill-primary" />
        </motion.div>
        
        <p className="font-script text-3xl md:text-4xl mb-4">
          Андрей & Дарья
        </p>
        
        <p className="font-serif text-xl md:text-2xl text-background/80 mb-6">
          22 августа 2026
        </p>
        
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="w-24 h-0.5 bg-primary/50 mx-auto mb-6"
        />
        
        <p className="text-sm text-background/60">
          Ждём вас с нетерпением!
        </p>
        
        <motion.p 
          className="text-xs text-background/40 mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Создано с любовью 💕
        </motion.p>
      </motion.div>
    </footer>
  )
}
