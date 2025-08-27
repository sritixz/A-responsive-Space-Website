import React from 'react'
import { FaReact} from "react-icons/fa";
import { FaShuttleSpace, FaSpaceAwesome} from "react-icons/fa6";

const ServiceData=[
    {
    title:"HST",
    content:"300-1500km",
    description:"Used for astronomical observations capturing stunnning images of the universe",
    icon:<FaReact className="text-7xl"/>,
    aosDelay:"300",

},
{
 title:"ISS",
    content:"500-1500km",
    description:"Its a habitable artificial satellite orbiting Earth and serves a space environment research laboratory",
    icon:<FaShuttleSpace className="text-7xl"/>,
    aosDelay:"300",
   
},
{
 title:"GPS",
    content:"300-1500km",
    description:"Part of the Global Positioning System(GPS) used for navigation",
    icon:<FaSpaceAwesome className="text-7xl"/>,
    aosDelay:"300",
   
}

]
const Services = () => {
  return (
    <div className="bg-black text-white">
        <div className="container">
            <div className="min-h-[400px]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
                   {
                    ServiceData.map((data,index)=>
                    (
                        <div className="min-h-[180px] flex flex-col justify-center items-center bg-sky-900/60 rounded-xl backdrop-blur-sm">
                            <h1>{data.title}</h1>
                            <p>{data.content}</p>
                            <p className="text-sm">{data.description}</p>
                        </div>
                    ))
                   }
                </div>

            </div>
        </div>
      
    </div>
  )
}

export default Services;
