"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Wine, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const drinks = [
  { id: 'wine', name: 'Вино', icon: '🍷' },
  { id: 'champagne', name: 'Шампанское', icon: '🥂' },
  { id: 'cognac', name: 'Коньяк', icon: '🥃' },
  { id: 'whiskey', name: 'Виски', icon: '🥃' },
  { id: 'vodka', name: 'Водка', icon: '🍸' },
  { id: 'beer', name: 'Пиво', icon: '🍺' },
  { id: 'juice', name: 'Сок', icon: '🧃' },
  { id: 'soda', name: 'Газировка', icon: '🥤' },
]

export function DrinkSelection() {
  const [selectedDrinks, setSelectedDrinks] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([])

  const toggleDrink = (id: string, e: React.MouseEvent) => {
    if (submitted) return
    
    const rect = (e.target as HTMLElement).getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top
    
    if (selectedDrinks.includes(id)) {
      setSelectedDrinks(selectedDrinks.filter(d => d !== id))
    } else if (selectedDrinks.length < 3) {
      setSelectedDrinks([...selectedDrinks, id])
      // Add sparkle effect
      const sparkleId = Date.now()
      setSparkles(prev => [...prev, { id: sparkleId, x, y }])
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => s.id !== sparkleId))
      }, 800)
    }
  }

  const handleSubmit = () => {
    if (selectedDrinks.length === 0) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card/80 backdrop-blur-sm rounded-[2rem] p-8 md:p-10 border border-primary/20 shadow-xl h-full flex flex-col items-center justify-center text-center min-h-[400px]"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6"
        >
          <Check className="w-10 h-10 text-primary" />
        </motion.div>
        <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-3">Отлично!</h3>
        <p className="text-muted-foreground mb-4">Ваш выбор сохранён</p>
        <div className="flex gap-3 flex-wrap justify-center">
          {selectedDrinks.map((id) => {
            const drink = drinks.find(d => d.id === id)
            return (
              <motion.span
                key={id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-3xl"
              >
                {drink?.icon}
              </motion.span>
            )
          })}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="bg-card/80 backdrop-blur-sm rounded-[2rem] p-6 md:p-8 border border-primary/20 shadow-xl relative"
    >
      {/* Sparkle effects */}
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            initial={{ opacity: 1, scale: 0, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -40 }}
            exit={{ opacity: 0 }}
            className="fixed text-2xl pointer-events-none z-50"
            style={{ left: sparkle.x, top: sparkle.y }}
          >
            ✨
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
          <Wine className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground">Что пьём?</h2>
          <p className="text-muted-foreground text-sm">Выберите до 3 вариантов</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {drinks.map((drink, index) => (
          <motion.button
            key={drink.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => toggleDrink(drink.id, e)}
            disabled={!selectedDrinks.includes(drink.id) && selectedDrinks.length >= 3}
            className={`relative p-4 rounded-xl border text-center transition-all duration-300 ${
              selectedDrinks.includes(drink.id)
                ? 'bg-primary/20 border-primary shadow-lg'
                : 'bg-muted/50 border-primary/10 hover:border-primary/30'
            } ${
              !selectedDrinks.includes(drink.id) && selectedDrinks.length >= 3 
                ? 'opacity-40 cursor-not-allowed' 
                : ''
            }`}
          >
            <motion.span 
              className="text-3xl block mb-2"
              animate={selectedDrinks.includes(drink.id) ? {
                y: [0, -10, 0],
                rotate: [0, 10, -10, 0]
              } : {}}
              transition={{ duration: 0.5 }}
            >
              {drink.icon}
            </motion.span>
            <span className="text-sm font-medium text-foreground">{drink.name}</span>
            
            {selectedDrinks.includes(drink.id) && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center"
              >
                <Check className="w-3 h-3 text-primary-foreground" />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Выбрано: <span className="text-primary font-semibold">{selectedDrinks.length}/3</span>
        </p>
        <Button
          onClick={handleSubmit}
          disabled={selectedDrinks.length === 0}
          className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
        >
          <Check className="w-4 h-4 mr-2" />
          Сохранить выбор
        </Button>
      </div>
    </motion.div>
  )
}
