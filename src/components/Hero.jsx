import React from "react";


const Hero=()=>{
    return(
        <div className="bg-black/20 h-full text-white relative z-50">
            <div className="h-full flex justify-center items-center p-4 ">
                <div className="container grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <div>
                        <h1 className="text-5xl font-bold leading-tight  pt-20">Orbit<br/> The Earth</h1>
                        <p>
                            Experience the wonder of our planet from a whole new perspective. Explore Earth's beauty, technology orbiting above, and the mysteries of the galaxy beyond. Whether you're a space enthusiast, a curious learner, or a dreamer looking to touch the stars — your journey begins here.
                        
                        </p>
                        <button className="bg-blue-400 text-white hover:bg-blue-500 px-5 py-1 rounded-md duration-200">Learn More</button>
                    </div>
                    <div></div>
                </div>
            </div>
        </div>
    );

};
export default Hero;