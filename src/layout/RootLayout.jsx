import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../component/shared/Navbar';
import Footer from '../component/shared/Footer';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";


const RootLayout = () => {
     return (
       <div>
         <Navbar />
         <Outlet />
         <Footer />

         <ToastContainer position="top-right" />
       </div>
     );
};

export default RootLayout;