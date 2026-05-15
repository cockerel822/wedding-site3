"use client"

import { motion } from "framer-motion"
import { Shirt } from "lucide-react"

const colors = [
  { name: "Бежевый", color: "#E8DCC8" },
  { name: "Пудровый", color: "#E8C4C4" },
  { name: "Мятный", color: "#C4E8D8" },
  { name: "Персиковый", color: "#F5D0C5" },
]

export function DressCode() {
  return (
    <section className="py-12 md:py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        <div className="bg-card/80 backdrop-blur-sm rounded-[2rem] p-8 md:p-10 border border-primary/20 shadow-xl text-center">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring" }}
            className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6"
          >
            <Shirt className="w-7 h-7 text-primary" />
          </motion.div>

          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Дресс-код</h2>
          
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Мы будем рады видеть вас в нарядах пастельных, нежных оттенков. 
            Просим воздержаться от белого и чёрного цветов.
          </p>

          <div className="flex justify-center gap-3 flex-wrap mb-6">
            {colors.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex flex-col items-center gap-2"
              >
                <div 
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-primary/20 shadow-md"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-muted-foreground">{item.name}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full text-sm text-muted-foreground"
          >
            <span>👗</span>
            <span>Элегантный стиль приветствуется</span>
            <span>🎩</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
