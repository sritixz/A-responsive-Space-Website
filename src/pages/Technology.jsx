import React from 'react'
import Tvideo from '../assets/technology.mp4'
import Timeline from './Timeline'
import TimelineH from './TimelineH'

const Technology = () => {
  return (
    <div className="min-h-screen flex items-center justify-center text-white">
      <video
        autoPlay
        loop
        muted
        preload="auto"
        className="fixed top-0 left-0 w-screen h-screen object-cover z-[-1]"
      src={Tvideo} ></video>
     <div className="relative z-30 w-full px-6 pt-32 flex flex-col items-left space-y-24">
      <h1 className="absolute text-[50px] top-[60px]  left-10 font-extrabold text-blue-100 animate-pulse">Innovations Driving Space Exploration </h1>
      <p className="mt-6 font-bold text-[20px]">Humanity’s path to space exploration began in ancient times, when civilizations like the Babylonians, Egyptians, and Greeks observed the skies, developed star maps, and created tools like the astrolabe to track celestial bodies. In India, ancient scholars such as Aryabhata, Brahmagupta, and Bhaskara II made remarkable contributions to astronomy — calculating the Earth’s rotation, predicting eclipses, and refining planetary motion models that aligned closely with modern findings. Medieval scholars in the Islamic world further improved astronomical calculations, while the Chinese pioneered early rocket designs using gunpowder. The Renaissance brought breakthroughs from Copernicus, Galileo, and Kepler, laying the scientific foundation for understanding planetary motion. In modern times, advances in physics, engineering, and materials science led to the development of powerful rockets, satellites, and space probes, enabling missions beyond Earth and ushering in the era of reusable spacecraft, AI-driven rovers, and deep-space observation.</p>
     <TimelineH/>
      <h1 className="text-3xl font-extrabold mb-8 text-[#EAEAEA] drop-shadow-[0_0_10px_rgba(255,255,255,0.7)] mx-auto text-[50px]">Modern Astronomy</h1>
    <p className="mt-6 font-bold text-[20px]"> Modern space technology builds on centuries of astronomical study and the achievements of the early Space Age, combining powerful rockets, reusable spacecraft, advanced satellites, and AI-driven systems to push the boundaries of exploration. International cooperation between agencies like NASA, ESA, ISRO, CNSA, and JAXA — along with private companies such as SpaceX and Blue Origin — has made space more accessible than ever. Technologies like reusable launch vehicles, precision navigation, and high-resolution telescopes such as the James Webb have revolutionized observation of both Earth and the cosmos. Missions like India’s Chandrayaan-3 to the Moon’s south pole, Mars rovers such as Perseverance, and deep-space probes like Voyager and Juno demonstrate how far exploration has come since the days of Sputnik and Apollo 11. These advancements not only extend human reach into the solar system but also lay the groundwork for future Moon bases, crewed Mars missions, and sustainable space travel, marking a new chapter in humanity’s journey from ancient sky-watchers to interplanetary explorers.</p>









Ask ChatGPT

      <Timeline/>
    </div>
    </div>
  )
}

export default Technology
