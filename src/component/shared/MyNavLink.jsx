import { NavLink } from "react-router-dom";


const MyNavLink = ({ to, children, icon: Icon }) => {
     return (
       <NavLink
         to={to}
         className={({ isActive }) =>
           `flex items-center font-semibold gap-1 px-3 py-1 rounded
                    ${isActive ? "bg-[#244D3F] text-white" : "text-gray-500"}`
         }
       >
         {Icon && <Icon />}
         {children}
       </NavLink>
     );
};

export default MyNavLink;