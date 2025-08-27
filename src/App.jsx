import React from 'react';
import bgVideo from './assets/earth-bg.mp4';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Services from './Services/Services.jsx';
import { BrowserRouter ,Routes,Route ,Navigate} from 'react-router-dom';
import About from './pages/About.jsx';
import Satellite from './pages/Satellite.jsx';
import Technology from './pages/Technology.jsx';
import Galaxy from './pages/Galaxy.jsx';
const App=()=>{
  return(
     <BrowserRouter>
    <div>
     <div className="h-[700px] relative">
     
     
<video
        autoPlay
        loop
        muted
        preload="auto"
        className="fixed top-0 left-0 w-screen h-screen object-cover z-[-1]"
      >
  <source src={bgVideo} type="video/mp4" />
</video>

   
     <div >
     <Navbar/>
     
       <Routes>
        <Route path="/" element={<><Hero /><Services /></>} />
             <Route path="/about" element={<About/>}/>
              <Route path="/galaxy" element={<Galaxy/>}/>
              <Route path="/satellite" element={<Satellite/>}/>
               <Route path="/technology" element={<Technology/>}/>
               <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    
     
      </div>
       
     </div>
   
  
    </div>
     </BrowserRouter>
    );
  
};
export default App;