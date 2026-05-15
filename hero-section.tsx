"use client"

import { motion } from "framer-motion"
import { MapPin, Clock, Calendar, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

const events = [
  {
    title: "Церемония в ЗАГСе",
    time: "15:40",
    location: "ЗАГС города",
    address: "ул. Примерная, 1",
    icon: "💒",
    mapLink: "#"
  },
  {
    title: "Банкет",
    time: "17:00",
    location: "Ресторан",
    address: "ул. Праздничная, 10",
    icon: "🎉",
    mapLink: "#"
  }
]

export function EventSchedule() {
  return (
    <section className="py-12 md:py-20 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <motion.span 
            className="text-4xl mb-4 block"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            📍
          </motion.span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-2">Расписание дня</h2>
          <p className="text-muted-foreground">Где и когда нас ждать</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -5 }}
              className="relative"
            >
              <div className="bg-card/80 backdrop-blur-sm rounded-[2rem] p-6 md:p-8 border border-primary/20 shadow-xl h-full">
                {/* Time badge */}
                <motion.div 
                  className="absolute -top-3 right-6 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.2 }}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {event.time}
                </motion.div>

                <span className="text-5xl block mb-4">{event.icon}</span>
                
                <h3 className="font-serif text-2xl text-foreground mb-4">{event.title}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">{event.location}</p>
                      <p className="text-sm text-muted-foreground">{event.address}</p>
                    </div>
                  </div>
                </div>

                <Button 
                  variant="outline"
                  className="w-full rounded-xl border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Построить маршрут
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline connector (desktop only) */}
        <div className="hidden md:block absolute left-1/2 top-1/2 -translate-y-1/2 w-12 h-0.5 bg-primary/30" style={{ marginLeft: '-1.5rem' }} />
      </motion.div>
    </section>
  )
}
