import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineHome } from "react-icons/ai";
import { FaRegClock } from "react-icons/fa6";
import { FaChartLine } from "react-icons/fa6";




const Navbar = () => {

     const [open, setOpen] = useState(false);

     return (
       <nav className="container mx-auto shadow">
         <div className="nav-container flex justify-between items-center px-4 py-3">
           <h2 className="logo text-[#1F2937] text-xl font-bold">
             Keen
             <span className="text-[#244D3F]">Keeper</span>
           </h2>

           <div className="nav-links flex">
             <button
               className="hamburger-menu sm:hidden"
               onClick={() => setOpen(!open)}
             >
               <GiHamburgerMenu />
             </button>

             <ul
               className={`absolute left-0 top-14 w-full bg-[#FFFFFF] p-4
                         sm:static sm:flex sm:items-center sm:gap-6 sm:bg-transparent sm:w-auto
                          ${open ? "block" : "hidden"}`}
             >
               <li className="text-xl">
                 <NavLink
                   to="/"
                   className={({ isActive }) =>
                     `flex items-center gap-1 px-3 py-1 rounded
                    ${isActive ? "bg-[#244D3F] text-white" : "text-gray-500"}`
                   }
                 >
                   <AiOutlineHome />
                   Home
                 </NavLink>
               </li>
               <li className="text-xl">
                 <NavLink
                   to="/timeline"
                   className={({ isActive }) =>
                     `flex items-center gap-1 px-3 py-1 rounded
                    ${isActive ? "bg-[#244D3F] text-white" : "text-gray-500"}`
                   }
                 >
                   <FaRegClock />
                   Timeline
                 </NavLink>
               </li>
               <li className="text-xl">
                 <NavLink
                   to="/stats"
                   className={({ isActive }) =>
                     `flex items-center gap-1 px-3 py-1 rounded
                    ${isActive ? "bg-[#244D3F] text-white" : "text-gray-500"}`
                   }
                 >
                   <FaChartLine />
                   Stats
                 </NavLink>
               </li>
             </ul>
           </div>
         </div>
       </nav>
     );
};

export default Navbar;