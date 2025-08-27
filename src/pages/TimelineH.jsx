import React from 'react'
import { motion } from 'framer-motion'

const events=[
{id:1 , year:"3000 BCE", description:" Babylonian astronomy: Detailed star charts and planetary records for calendars."},
{id:2 , year:"2500 BCE", description:"Egyptians align pyramids with specific stars (e.g., Orion’s Belt)."},
{id:3 , year:"2000 BCE", description:"Mayan astronomy begins: precise Venus tracking for agriculture and rituals."},
{id:4 , year:"600 BCE", description:"Thales of Miletus predicts a solar eclipse (ancient Greece)."},
{id:5 , year:"500 BCE", description:" Pythagoras suggests the Earth is spherical."},
{id:6 , year:"140 CE", description:"Ptolemy’s Almagest: Geocentric model dominates for over 1,000 years."},
{id:7 , year:"476 CE", description:"  Indian astronomer Aryabhata proposes Earth rotates on its axis."},
{id:8 , year:"800–1100 CE", description:"Chinese astronomers record comets, eclipses, and a supernova (1054 CE)."},
{id:9 , year:"1000 CE", description:" Al-Biruni measures Earth’s radius with high accuracy (Islamic Golden Age)"},
{id:10 , year:"1250 CE", description:"Nasir al-Din al-Tusi develops Tusi-couple, improving planetary motion models."}

]

const TimelineH = () => {
 return (
    <div className="flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-8 text-[#EAEAEA] drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">Timeline of Ancient Astronomy</h1>
      <div className="relative border-l-4 border-blue-500">
        {events.map((event) => (
          <motion.div
            key={event.id} // ✅ unique ID instead of index
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10 ml-6"
          >
            {/* Dot */}
            <div className="absolute -left-4 w-8 h-8 bg-blue-500 rounded-full border-4 border-white"></div>

            {/* Content */}
            <div className="bg-[#FFD700]
             shadow-lg rounded-lg p-4 max-w-sm">
              <p className="text-sm text-[#0A0A0A]">{event.year}</p>
              <h2 className="text-lg font-semibold">{event.title}</h2>
              <p className="text-[#999999]">{event.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default TimelineH
