"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Check, Send, User, Users, Church, PartyPopper } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function RSVPForm() {
  const [formData, setFormData] = useState({
    name: '',
    plusOne: 'нет',
    plusOneName: '',
    ceremony: 'да',
    attending: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!formData.name || !formData.attending) return
    
    setIsSubmitting(true)
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSubmitted(true)
    setIsSubmitting(false)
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
        <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-3">Спасибо!</h3>
        <p className="text-muted-foreground">Ваш ответ получен. Ждём вас на празднике!</p>
        <motion.div
          className="mt-6 flex gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {['🎉', '💒', '🥂'].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="text-2xl"
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="bg-card/80 backdrop-blur-sm rounded-[2rem] p-6 md:p-8 border border-primary/20 shadow-xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
          <Check className="w-5 h-5 text-primary" />
        </div>
        <h2 className="font-serif text-2xl md:text-3xl text-foreground">Подтверждение</h2>
      </div>
      
      <div className="space-y-5">
        <div className="space-y-2">
          <Label className="text-foreground font-medium flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Ваше имя
          </Label>
          <Input
            placeholder="Как к вам обращаться?"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-muted/50 border-primary/20 rounded-xl h-12 focus:border-primary focus:ring-primary/20"
          />
        </div>
        
        <div className="space-y-2">
          <Label className="text-foreground font-medium flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            Будете с +1?
          </Label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'нет', label: 'Нет, я один(а)' },
              { value: 'да', label: 'Да, со мной гость' }
            ].map((option) => (
              <motion.button
                key={option.value}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setFormData({ ...formData, plusOne: option.value })}
                className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                  formData.plusOne === option.value
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted/50 border-primary/20 text-foreground hover:border-primary/40'
                }`}
              >
                {option.label}
              </motion.button>
            ))}
          </div>
        </div>
        
        {formData.plusOne === 'да' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-2"
          >
            <Label className="text-foreground font-medium">Имя +1</Label>
            <Input
              placeholder="Имя вашего гостя"
              value={formData.plusOneName}
              onChange={(e) => setFormData({ ...formData, plusOneName: e.target.value })}
              className="bg-muted/50 border-primary/20 rounded-xl h-12 focus:border-primary focus:ring-primary/20"
            />
          </motion.div>
        )}
        
        <div className="space-y-2">
          <Label className="text-foreground font-medium flex items-center gap-2">
            <Church className="w-4 h-4 text-primary" />
            Церемония в ЗАГСе (15:40)?
          </Label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'да', label: 'Буду' },
              { value: 'нет', label: 'Только банкет' }
            ].map((option) => (
              <motion.button
                key={option.value}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setFormData({ ...formData, ceremony: option.value })}
                className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                  formData.ceremony === option.value
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted/50 border-primary/20 text-foreground hover:border-primary/40'
                }`}
              >
                {option.label}
              </motion.button>
            ))}
          </div>
        </div>
        
        <div className="space-y-3">
          <Label className="text-foreground font-medium flex items-center gap-2">
            <PartyPopper className="w-4 h-4 text-primary" />
            Ваше решение
          </Label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'yes', label: '✨ Я буду!', color: 'primary' },
              { value: 'no', label: '😔 Не смогу', color: 'muted' }
            ].map((option) => (
              <motion.button
                key={option.value}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setFormData({ ...formData, attending: option.value })}
                className={`p-4 rounded-xl border text-base font-semibold transition-all ${
                  formData.attending === option.value
                    ? option.value === 'yes' 
                      ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                      : 'bg-muted text-muted-foreground border-muted'
                    : 'bg-muted/50 border-primary/20 text-foreground hover:border-primary/40'
                }`}
              >
                {option.label}
              </motion.button>
            ))}
          </div>
        </div>
        
        <Button
          onClick={handleSubmit}
          disabled={!formData.name || !formData.attending || isSubmitting}
          className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
        >
          {isSubmitting ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
            />
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Отправить ответ
            </>
          )}
        </Button>
      </div>
    </motion.div>
  )
}
