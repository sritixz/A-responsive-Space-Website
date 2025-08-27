import React from 'react';
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";
const Navbar = () => {
   return (<div>
      <nav>

     
     <div className="fixed top-0 right-0 w-full z-50 bg-black/10 backdrop-blur-sm py-4 sm:py-4">
        <div className="container mx-auto flex items-center justify-between">
            <div className="flex justify-between-items-center gap-12">
               <div className="absolute left-0 flex items-center gap-2">
                  <img src={Logo} alt="" className="w-12"/>
                  <span>     </span>
               </div>
                <div className= " text-white">
                   <ul className="flex items-center gap-6 text-xl py-4" >
                    <li>
                     <Link to="/about">About</Link></li>
                    <li><Link to='/technology'>Technology</Link></li>
                    <li><Link to='/galaxy'>Galaxy</Link></li>
                    <li><Link to='/satellite'>Satellite</Link></li>
                   </ul>
                   </div>
                    
                  <button className=" text-white border-2 border-white px-3 py-1 rounded-md">Login</button>
                
                
                
            </div>
           
        </div>

        
      
     </div>

</div>
</nav>)
};
export default Navbar;