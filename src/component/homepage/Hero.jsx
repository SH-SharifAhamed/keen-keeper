import React from 'react';
import { MdAdd } from "react-icons/md";

const Hero = () => {
     return (
       <div className="container mx-auto bg-[#F8FAFC] flex flex-col justify-center items-center px-4 py-3 my-10">
         <div className="text-center">
           <h1 className="font-bold text-[#1F2937] text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center">
             Friends to keep close in your life
           </h1>
           <p className="text-center text-[#64748B] my-4">
             Your personal shelf of meaningful connections. Browse, tend, and
             nurture the relationships that matter most.
           </p>
           <button
             className="mx-auto block group flex juestify-center items-center gap-2 
                   bg-[#244D3F] text-white 
                   px-5 py-2.5 rounded-xl font-medium
                   shadow-md
                   transition-all duration-300 ease-in-out
                   hover:bg-[#1b3a30] hover:shadow-xl hover:-translate-y-0.5
                   active:scale-95"
           >
             <MdAdd className="text-lg transition-transform duration-300 group-hover:rotate-90" />{" "}
             <span className="tracking-wide">Add a Friend</span>
           </button>
         </div>
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
           <div
             className="rounded-2xl text-center shadow bg-[#ffffff] p-4
           transition duration-300 ease-in-out 
                  hover:-translate-y-2 hover:shadow-xl hover:bg-blue-50 cursor-pointer"
           >
             <h2>10</h2>
             <p>Total Friends</p>
           </div>
           <div
             className="rounded-2xl text-center shadow bg-[#ffffff] p-4
           transition duration-300 ease-in-out 
                  hover:-translate-y-2 hover:shadow-xl hover:bg-green-50 cursor-pointer"
           >
             <h2>3</h2>
             <p>On Track</p>
           </div>
           <div
             className="rounded-2xl text-center shadow bg-[#ffffff] p-4
           transition duration-300 ease-in-out 
                  hover:-translate-y-2 hover:shadow-xl hover:bg-yellow-50 cursor-pointer"
           >
             <h2>6</h2>
             <p>Need Attention</p>
           </div>
           <div
             className="rounded-2xl text-center shadow bg-[#ffffff] p-4
           transition duration-300 ease-in-out 
                  hover:-translate-y-2 hover:shadow-xl hover:bg-purple-50 cursor-pointer"
           >
             <h2>12</h2>
             <p>Interactions This Month</p>
           </div>
         </div>
       </div>
     );
};

export default Hero;