import React from 'react'
import { motion } from 'framer-motion'

const events=[
{id:1 , year:"1957", description:"Sputnik 1 (USSR): First artificial satellite."},
{id:2 , year:"1961", description:"Yuri Gagarin (USSR): First human in space."},
{id:3 , year:"1965", description:"Alexei Leonov (USSR): First spacewalk."},
{id:4 , year:"1969", description:"Apollo 11 (USA): First humans land on the Moon."},
{id:5 , year:"1971", description:"Salyut 1 (USSR): First space station."},
{id:6 , year:"1977", description:"Voyager 1 & 2: Deep space exploration begins."},
{id:7 , year:"1981", description:" First Space Shuttle flight (USA)."},
{id:8 , year:"1986", description:"Mir space station launched (USSR)."},
{id:9 , year:"1990", description:"Hubble Space Telescope launched."},
{id:10 , year:"1998", description:"International Space Station construction begins"},
{id:11 , year:"2003", description:"Yang Liwei (China): First Chinese astronaut."},
{id:12 , year:"2004", description:"SpaceShipOne: First private crewed spaceflight."},
{id:13 , year:"2012", description:"SpaceX Dragon: First commercial spacecraft to dock with ISS."},
{id:14 , year:"2021", description:"James Webb Space Telescope launched."},
{id:15 , year:"2023", description:"Chandrayaan-3 (India): First landing near Moon’s south pole."}
]

const Timeline = () => {
 return (
    <div className="flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-8 text-[#EAEAEA] drop-shadow-[0_0_10px_rgba(255,255,255,0.7)] ">Timelne of Modern Astronomy</h1>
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
            <div className="bg-[#E0F2FE]
             shadow-lg rounded-lg p-4 max-w-sm">
              <p className="text-sm text-gray-500">{event.year}</p>
              <h2 className="text-lg font-semibold">{event.title}</h2>
              <p className="text-[#3B82F6]">{event.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Timeline
