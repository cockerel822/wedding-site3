"use client"

import { motion } from "framer-motion"
import { Instagram, Send, Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const contacts = [
  {
    name: "Андрей",
    role: "Жених",
    phone: "+7 (999) 123-45-67",
    telegram: "@andrey",
    avatar: "👨"
  },
  {
    name: "Дарья", 
    role: "Невеста",
    phone: "+7 (999) 765-43-21",
    telegram: "@darya",
    avatar: "👩"
  }
]

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#", color: "hover:bg-pink-500" },
  { icon: Send, label: "Telegram", href: "#", color: "hover:bg-blue-500" },
]

export function ContactSection() {
  return (
    <section className="py-12 md:py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <motion.span 
            className="text-4xl mb-4 block"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            📞
          </motion.span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-2">Связаться с нами</h2>
          <p className="text-muted-foreground">Если у вас есть вопросы</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.name}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-card/80 backdrop-blur-sm rounded-[2rem] p-6 md:p-8 border border-primary/20 shadow-xl text-center"
            >
              <motion.span 
                className="text-6xl block mb-4"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
              >
                {contact.avatar}
              </motion.span>
              
              <h3 className="font-serif text-2xl text-foreground mb-1">{contact.name}</h3>
              <p className="text-primary text-sm font-medium mb-4">{contact.role}</p>
              
              <div className="space-y-3">
                <a 
                  href={`tel:${contact.phone}`}
                  className="flex items-center justify-center gap-2 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="text-foreground">{contact.phone}</span>
                </a>
                
                <a 
                  href={`https://t.me/${contact.telegram.replace('@', '')}`}
                  className="flex items-center justify-center gap-2 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <span className="text-foreground">{contact.telegram}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4"
        >
          {socialLinks.map((link) => (
            <Button
              key={link.label}
              variant="outline"
              size="lg"
              asChild
              className={`rounded-xl border-primary/30 text-foreground ${link.color} hover:text-white hover:border-transparent transition-all`}
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <link.icon className="w-5 h-5 mr-2" />
                {link.label}
              </a>
            </Button>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
