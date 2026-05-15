"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { MessageSquare, X, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FloatingActions() {
  const [showSecret, setShowSecret] = useState(false)

  return (
    <>
      {/* Floating buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 right-6 flex flex-col gap-3 z-50"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={() => setShowSecret(true)}
            className="h-14 px-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl font-semibold"
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Секрет
          </Button>
        </motion.div>
      </motion.div>

      {/* Secret Modal */}
      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowSecret(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-[2rem] p-8 max-w-md w-full shadow-2xl border border-primary/20 relative"
            >
              <button
                onClick={() => setShowSecret(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center">
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-6"
                >
                  🤫
                </motion.div>

                <h3 className="font-serif text-2xl text-foreground mb-4">
                  Маленький секрет
                </h3>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Мы очень рады, что вы открыли это сообщение! 
                  Знаете ли вы, что наша история началась ровно 5 лет назад? 
                  И каждый день мы благодарны за эту встречу!
                </p>

                <motion.div
                  className="flex justify-center gap-2"
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        scale: [1, 1.3, 1],
                        y: [0, -5, 0]
                      }}
                      transition={{ 
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.15
                      }}
                    >
                      <Heart className="w-5 h-5 text-accent fill-accent" />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
