"use client"

import { motion } from "framer-motion"
import { Gift, Copy, Check, Heart } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function GiftSection() {
  const [copied, setCopied] = useState(false)
  const cardNumber = "2202 2020 1234 5678"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(cardNumber.replace(/\s/g, ''))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="py-12 md:py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        <div className="relative bg-gradient-to-br from-primary/10 via-card to-accent/10 rounded-[2rem] p-8 md:p-12 border border-primary/20 shadow-xl overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
          
          <div className="relative text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6"
            >
              <Gift className="w-8 h-8 text-primary" />
            </motion.div>

            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Лучший подарок
            </h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed"
            >
              Самый ценный подарок для нас — это ваше присутствие! Но если вы хотите порадовать нас материально, мы будем благодарны за вклад в нашу мечту
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 mb-6"
            >
              <p className="text-sm text-muted-foreground mb-2">Номер карты</p>
              <div className="flex items-center justify-center gap-3">
                <span className="font-mono text-xl md:text-2xl text-foreground tracking-wider">
                  {cardNumber}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={copyToClipboard}
                  className="h-10 w-10 rounded-xl hover:bg-primary/10"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-primary" />
                  ) : (
                    <Copy className="w-5 h-5 text-muted-foreground" />
                  )}
                </Button>
              </div>
              {copied && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-primary mt-2"
                >
                  Скопировано!
                </motion.p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center gap-2 text-muted-foreground"
            >
              <Heart className="w-4 h-4 text-accent" />
              <span className="text-sm">Спасибо, что вы с нами!</span>
              <Heart className="w-4 h-4 text-accent" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
