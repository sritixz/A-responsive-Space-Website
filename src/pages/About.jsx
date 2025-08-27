import React from 'react'
import Uvideo from '../assets/universe1.mp4'
import Origin from '../assets/accretion-nature.webp'
import Location from '../assets/location.jpg'
import Shape from '../assets/shape.webp'

const About = () => {
  return (
    <div className="min-h-screen flex items-center justify-center text-white">
      <video
        autoPlay
        loop
        muted
        preload="auto"
        className="fixed top-0 left-0 w-screen h-screen object-cover z-[-1]"
      >
        <source src={Uvideo} type="video/mp4" />
      </video>

      <div className="relative z-30 w-full px-6 pt-32 flex flex-col items-center space-y-24">
        
        <section className="max-w-4xl text-center">
          <h1 className="text-[50px] font-extrabold drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]" animate-bounce>Origin</h1>
          <p className="text-[20px] mt-6">
            Earth formed about 4.54 billion years ago from dust and gas surrounding the young Sun. 
            Over time, gravity pulled these particles together, and the planet gradually cooled, 
            forming land, water, and an atmosphere. Scientists believe giant impacts, including 
            one with a Mars-sized body, helped shape Earth’s surface. This impact also likely led 
            to the formation of the Moon, which stabilizes Earth’s tilt and seasons. Fossil and rock 
            evidence show how Earth has constantly changed since its origin.
          </p>
          <img src={Origin}  className="w-32 h-32 object-cover rounded-full flex flex-col items-center mx-auto"/>
        </section>

        <section className="max-w-4xl text-center">
          <h1 className="text-[50px] font-extrabold drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">Location</h1>
          <p className="text-[20px] mt-6">
            Earth is the third planet from the Sun, at a distance of about 150 million kilometers. 
            This distance, known as 1 Astronomical Unit (AU), places Earth in the “habitable zone,” 
            where conditions allow liquid water to exist. It lies between Venus and Mars in the Solar System. 
            Because of its location, Earth receives the right amount of sunlight and heat necessary for life. 
            Its orbit is nearly circular, keeping conditions stable for millions of years.
          </p>
          <img src={Location}  className="w-32 h-32 object-cover  flex flex-col items-center mx-auto"/>
        </section>

        <section className="max-w-4xl text-center">
          <h1 className="text-[50px] font-extrabold drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">Shape</h1>
          <p className="text-[20px] mt-6">
            Earth is an oblate spheroid, meaning it is almost spherical but slightly flattened 
            at the poles and bulging at the equator. This shape results from the planet’s rotation. 
            The equatorial diameter is about 43 kilometers larger than the polar diameter. 
            This bulging also affects gravity slightly, making it weaker at the equator compared to the poles. 
            Satellite images confirm this shape, proving Earth is not a perfect sphere.
          </p>
          <img src={Shape}  className="w-32 h-32 object-cover rounded-full flex flex-col items-center mx-auto"/>
        </section>

        <section className="max-w-4xl text-center">
          <h1 className="text-[50px] font-extrabold drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">Structure</h1>
          <p className="text-[20px] mt-6">
            The surface of Earth is divided into land (29%) and water (71%), with oceans, continents, 
            mountains, and valleys. Its atmosphere, made mostly of nitrogen and oxygen, protects life 
            and controls climate. The atmosphere also shields Earth from harmful solar radiation and 
            helps regulate temperature. Earth’s surface is dynamic, constantly changing due to processes 
            like erosion, volcanism, and plate tectonics. These processes recycle materials and create 
            new landforms over time.
          </p>
        </section>
      </div>
    </div>
  )
}

export default About
