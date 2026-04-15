import React from 'react';
import { Link } from 'react-router-dom';
import facebook from '../../assets/facebook.png';
import twitter from '../../assets/twitter.png';
import instagram from '../../assets/instagram.png';




const Footer = () => {
     return (
       <footer className="container mx-auto text-center py-4 mt-8 text-white bg-[#244D3F]">
         <div className="footer-content">
           <h1 className="text-2xl font-bold mb-2">KeenKeeper</h1>
           <p className="mb-2 text-gray-300">
             Your personal shelf of meaningful connections. Browse, tend, and
             nurture the relationships that matter most.
           </p>
           <div>
             <h2 className="text-lg font-semibold mb-2">Social Links</h2>
             <ul className="flex justify-center gap-4 my-2">
               <li className="w-6">
                 <img src={instagram} alt="" />
               </li>
               <li className="w-6">
                 <img src={facebook} alt="" />
               </li>
               <li className="w-6">
                 <img src={twitter} alt="" />
               </li>
             </ul>
           </div>
           <hr className="my-4" />
           <div className="container mx-auto flex justify-between items-center gap-2 px-4">
             <p className="text-sm text-gray-400">
               &copy; 2023 KeenKeeper. All rights reserved.
             </p>
             <span className="flex text-sm gap-2">
               <Link to="/privacy" className="mx-2 text-gray-400">
                 Privacy Policy
               </Link>
               |
               <Link to="/terms" className="mx-2 text-gray-400">
                 Terms of Service
               </Link>
               |
               <Link to="/contact" className="mx-2 text-gray-400">
                 Cookies
               </Link>
             </span>
           </div>
         </div>
       </footer>
     );
};

export default Footer;