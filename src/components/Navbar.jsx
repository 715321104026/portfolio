import { FaHome } from "react-icons/fa";
import { SiHyperskill } from "react-icons/si";
import { SiPolymerproject } from "react-icons/si";
import React from 'react'
import { Link } from 'react-router-dom';

function Navbar() {
  const navLinks = [
    {
    name : "Home",
    path : "/",
    icon : <FaHome size={20} />,
  },
  {
    name : "Skills",
    path : "/skills",
    icon : <SiHyperskill size={20} />,

  },
  {
    name : "Projects",
    path : "/prpjects",
    icon : <SiPolymerproject size={20} />,
    

  }
];
  return (
    // /right side
    
    <div className='h-auto flex justify-around items-center border-b-2 border-gray-400 bg-slate-50 fixed top-0 w-full'>
      <div className='h-28 flex justify-center items-center'>

       
        <img src="https://upload.wikimedia.org/wikipedia/commons/d/dc/Portfolio.hu_full_logo.png?20200513123442"
        alt="" className=" h-full "/>
        
      </div>
      {/* //left side */}
      <div className="h-28 flex justify-center items-center gap-4">
        <ul className="flex justify-center items-center gap-4 ">
          {navLinks.map((navLink,index) =>{
            return(
              <Link to = {navLink.path} 
              className= "flex justify-center items-center gap-2">
              
                {navLink.icon}
                <h1 className='text-xl'>{navLink.name}</h1>

              </Link>
              
            );
          }
          
        )}
        </ul>
      </div>

    </div>
    
  )
};

export default Navbar