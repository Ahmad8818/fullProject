import { Button } from '@mui/material'
import React, { useContext, useEffect } from 'react'
import { IoHome } from "react-icons/io5";
import { IoMdSearch } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { IoBagCheckOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { MdOutlineFilterAlt } from "react-icons/md";
import { myContext } from '../../../App';
import { useLocation } from 'react-router-dom';
const MobileNav = () => {
  const context = useContext(myContext)
  const location = useLocation();
  useEffect(()=>{
    if(location.pathname === "/productListing"){
      context?.setIsFilterBtnShow(true)
    }else{
      context?.setIsFilterBtnShow(false)
    }
  },[location])
 const openFilters = () => {
    console.log("Button clicked");
    context?.setOpenFilter(true);
  };


 
return (
  <div 
   className="mobileNav fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 flex items-center justify-between p-2 md:hidden z-[99999]"
  // className="mobileNav fixed !bottom-0 !left-0 w-full bg-white border-t
  //  border-gray-200 gap-0 shadow-md flex items-center justify-between !p-1  !py-2 !px-3 !md:hidden z-50"
   >
    <NavLink to='/'  exact={true} activeClassName="isActive"> 
    <Button className="flex flex-col items-center !w-[40px] min-w-[40px] !capitalize !text-gray-700 hover:!text-[#ff5252] transition">
      <IoHome size={22} />
      <span className="text-[12px] mt-1">Home</span>
    </Button>
    </NavLink>
    {
      context?.isFilterBtnShow === true && 
          <Button className="flex !bg-[#ff5252] !rounded-full h-[40px] flex-col items-center !w-[40px] min-w-[40px]
     !capitalize !text-gray-700 hover:!text-[#ff5252] transition z-[999] relative" 
     onClick={ openFilters}
>
      <MdOutlineFilterAlt  size={22} className='text-white' />
    </Button>
    }
   
    {/* <NavLink to='/' exact={true} activeClassName="isActive" > */}

    <Button
    onClick={()=> context?.setOpenSearchPannel(true)}
    className="flex flex-col items-center !w-[40px] min-w-[40px] !capitalize !text-gray-700 hover:!text-[#ff5252] transition">
      <IoMdSearch size={22} />
      <span className="text-[12px] mt-1">Search</span>
    </Button>
    {/* </NavLink> */}

    <NavLink to='/myList' exact={true} activeClassName="isActive" >
    <Button className="flex flex-col items-center !w-[40px] min-w-[40px] !capitalize !text-gray-700 hover:!text-[#ff5252] transition">
      <FaRegHeart size={20} />
      <span className="text-[12px] mt-1">Wishlist</span>
    </Button>
    </NavLink>
    <NavLink to='/order' exact={true} activeClassName="isActive" >

    <Button className="flex flex-col items-center !w-[40px] min-w-[40px] !capitalize !text-gray-700 hover:!text-[#ff5252] transition">
      <IoBagCheckOutline size={22} />
      <span className="text-[12px] mt-1">Orders</span>
    </Button>
    </NavLink>
    <NavLink to='/profile' exact={true} activeClassName="isActive">

    <Button className="flex flex-col items-center !w-[40px] min-w-[40px] !capitalize !text-gray-700 hover:!text-[#ff5252] transition">
      <FaRegUser size={20} />
      <span className="text-[12px] mt-1">Account</span>
    </Button>
    </NavLink>
  </div>




    
);

}

export default MobileNav



// import React, { useContext, useEffect } from "react";
// import { Button } from "@mui/material";
// import { IoHome } from "react-icons/io5";
// import { IoMdSearch } from "react-icons/io";
// import { FaRegHeart, FaRegUser } from "react-icons/fa";
// import { IoBagCheckOutline } from "react-icons/io5";
// import { NavLink } from "react-router-dom";
// import { MdOutlineFilterAlt } from "react-icons/md";
// import { myContext } from "../../../App";

// const MobileNav = () => {
//   const context = useContext(myContext);

//   useEffect(() => {
//     console.log("✅ MobileNav mounted");
//     // show computed style pointerEvents of .mobileNav
//     const el = document.querySelector(".mobileNav");
//     if (el) {
//       console.log("mobileNav exists — pointerEvents:", getComputedStyle(el).pointerEvents);
//       console.log("mobileNav zIndex:", getComputedStyle(el).zIndex);
//     } else {
//       console.log("mobileNav element NOT found in DOM");
//     }
//   }, []);

//   const openFilters = () => {
//     console.log("Button clicked (openFilters)"); // should log on click
//     // context?.setOpenFilter(true);
//   };

//   return (
//     <div
//       className="mobileNav fixed !bottom-0 !left-0 w-full bg-white border-t border-gray-200 gap-0 shadow-md flex items-center justify-between !p-1 !py-2 !px-3 !md:hidden z-[999]"
//       // temporary inline style to ensure nothing covers it
//       style={{ position: "fixed", bottom: 0, left: 0, zIndex: 99999 }}
//     >
//       <NavLink to="/" exact={true} activeClassName="isActive">
//         <Button
//           className="flex flex-col items-center !w-[40px] min-w-[40px] !capitalize !text-gray-700 hover:!text-[#ff5252] transition"
//           onClick={() => console.log("Home clicked")}
//         >
//           <IoHome size={22} />
//           <span className="text-[12px] mt-1">Home</span>
//         </Button>
//       </NavLink>

//       {/* FILTER BUTTON */}
//       <Button
//         className="flex !bg-[#ff5252] !rounded-full h-[40px] flex-col items-center !w-[40px] min-w-[40px] !capitalize !text-gray-700 hover:!text-[#ff5252] transition z-[999] relative"
//         onClick={openFilters}
//         style={{ pointerEvents: "auto" }}
//       >
//         <MdOutlineFilterAlt size={22} className="text-white" />
//       </Button>

//       {/* A plain native button to verify clicks outside MUI */}
//       <button
//         onClick={() => console.log("Native test button clicked")}
//         style={{
//           marginLeft: 8,
//           padding: "6px 8px",
//           borderRadius: 6,
//           border: "1px solid #ddd",
//           background: "#fff",
//         }}
//       >
//         Native Test
//       </button>

//       <Button className="flex flex-col items-center !w-[40px] min-w-[40px]" onClick={() => console.log("Search clicked")}>
//         <IoMdSearch size={22} />
//         <span className="text-[12px] mt-1">Search</span>
//       </Button>

//       <NavLink to="/myList" exact={true} activeClassName="isActive">
//         <Button className="flex flex-col items-center !w-[40px] min-w-[40px]" onClick={() => console.log("Wishlist clicked")}>
//           <FaRegHeart size={20} />
//           <span className="text-[12px] mt-1">Wishlist</span>
//         </Button>
//       </NavLink>

//       <NavLink to="/order" exact={true} activeClassName="isActive">
//         <Button className="flex flex-col items-center !w-[40px] min-w-[40px]" onClick={() => console.log("Orders clicked")}>
//           <IoBagCheckOutline size={22} />
//           <span className="text-[12px] mt-1">Orders</span>
//         </Button>
//       </NavLink>

//       <NavLink to="/profile" exact={true} activeClassName="isActive">
//         <Button className="flex flex-col items-center !w-[40px] min-w-[40px]" onClick={() => console.log("Account clicked")}>
//           <FaRegUser size={20} />
//           <span className="text-[12px] mt-1">Account</span>
//         </Button>
//       </NavLink>
//     </div>
//   );
// };

// export default MobileNav;
