import React, { useState } from 'react'
import DashboardIcon from '@mui/icons-material/Dashboard';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import CategoryIcon from '@mui/icons-material/Category';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ImageIcon from '@mui/icons-material/Image';
import DescriptionIcon from '@mui/icons-material/Description';
import LogoutIcon from '@mui/icons-material/Logout';
import { Button, List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import ArrowRightIcon from '@mui/icons-material/ArrowRight'; 
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord'; // For sub-menu bullet points
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { Collapse } from 'react-collapse';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ activeMenu, onMenuClick, isSidebarOpen , }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
    const subMenus = {
    'Home Slides': ['Home Slide List', 'Add New Banner'],
    'Category': [' Category List', 'Add New Category', 'Sub Category List','Add New SubCategory'],
    'Products': [' Products List','Product Upload','Add Product Rams', 'Add Product Weight', 'Add Product Size'],
    'Banners': ['Home Banners List', 'Add Home Banner','Home Banner List2','Add Banner'],
    'Blogs': ['All Blogs', 'Add New Blog', 'Blog Categories'],
  };
  
  const isOpenSubmenu = (index) => {
    if (index === openDropdown) {
      setOpenDropdown(null); // Close if already open
    } else {
      setOpenDropdown(index); // Open the clicked dropdown
    }
    // onMenuClick(index); // Still call the parent's menu click handler for active state/page change
  };

const menuButtonClass = (menuName) => `
    w-full !uppercase flex gap-3 !text-[14px] !justify-start !font-bold !m-1 rounded-lg normal-case transition-colors duration-200
    ${activeMenu === menuName ? '!bg-[#f1f1f1] !text-[#ff5252]' : '!text-gray-600 hover:!bg-gray-100'}
  `;

  const subMenuButtonClass = (menuName) => `
    w-full !pl-8 !uppercase flex gap-3 !text-[12px] !justify-start !font-[600] !p-2 rounded-lg normal-case transition-colors duration-200
    ${activeMenu === menuName ? '!bg-[#f1f1f1] !text-blue-600' : '!text-gray-500 hover:!bg-gray-100'}
  `;

  return (
     <aside className={`bg-white shadow-lg h-full   !p-2 rounded-r-lg !transition-all !duration-200 overflow-y-scroll ${
      isSidebarOpen ? '!w-64' : '!w-0 overflow-hidden'
    } md:w-64`}>
      <div className={`flex items-center !mb-10 ${isSidebarOpen ? '' : 'hidden'}`}>
        <img src="https://placehold.co/40x40/000000/FFFFFF?text=CS" alt="ClassyShop Logo" className="rounded-full !mr-3" />
        <h1 className="text-xl font-bold text-gray-800">CLASSYSHOP<br /><span className="text-sm font-normal">BIG MEGA STORE</span></h1>
      </div>
      <nav className={isSidebarOpen ? '' : 'hidden'}>
       <ul className='!mt-4  '>
        <li><Button className={menuButtonClass("Dashboard")}
          onClick={() => {  onMenuClick("Dashboard"); }}>
         <span><DashboardIcon className='text-[#ff5252]'/></span>Dashboard</Button>
        </li>
        
         <li>  <Button className={menuButtonClass("Home Slides")}
          onClick={() => { isOpenSubmenu(1); onMenuClick("Home Slides"); }}>
         <span><SlideshowIcon className='text-[#ff5252]'/></span>Home Slides
         <span className='!ml-auto w-[30px] h-[30px] flex items-center justify-center '> 
          {openDropdown===1 ? <ArrowDropDownIcon/>:<ArrowRightIcon/>}
         </span>
         </Button>
        
          <Collapse isOpened = {openDropdown === 1 ? true : false}  >
          <ul className='w-full'>
            <li className='w-full  '>
            <Button className='w-full !pl-8  !uppercase flex gap-3 
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]'
         onClick={() => onMenuClick("homeBanner")}  >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
         Home Banner List
         </Button>
        

            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' 
          onClick={() => onMenuClick("addHomeBanner")}>
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Add Home Banner Slide
         </Button>
            </li>
          </ul>
          </Collapse>

        </li>
         <li><Button  className={menuButtonClass("Category")} 
         onClick={() => { isOpenSubmenu(2); onMenuClick("Category"); }}>
         <span><CategoryIcon className='text-[#ff5252]'/></span>Category
         <span className='!ml-auto w-[30px] h-[30px] flex items-center justify-center '>
          {openDropdown===2 ? <ArrowDropDownIcon/>:<ArrowRightIcon/>}
         </span>
         
         </Button>
          <Collapse isOpened = {openDropdown === 2 ? true : false}  >
          <ul className='w-full'>
            <li className='w-full'>
             
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]'
         onClick={() => onMenuClick("categoryList")}>
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
             Category List 
         </Button>
         
            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]'
         onClick={()=> onMenuClick("addCategory")} >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Add New Category
         </Button>
            </li>
            <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' 
          onClick={()=> onMenuClick("subCategory")}>
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Sub Category List
         </Button>
            </li>
            <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]'
         onClick={()=> onMenuClick("addSubCategory")} >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Add New SubCategory
         </Button>
            </li>
          </ul>
          </Collapse>
        </li>
         <li><Button  className={menuButtonClass("Products")}
          onClick={() => { isOpenSubmenu(3); onMenuClick("Products"); }}>
         <span><ShoppingCartIcon className='text-[#ff5252]'/></span>Products
         <span className='!ml-auto w-[30px] h-[30px] flex items-center justify-center '>
           {openDropdown===3 ? <ArrowDropDownIcon/>:<ArrowRightIcon/>}
          </span>
         
         </Button>
          <Collapse isOpened = {openDropdown === 3 ? true : false}  >
          <ul className='w-full'>
            <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]'
          onClick={() => onMenuClick("ProductList")}>
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
          Products List
         </Button>
            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' 
          onClick={() => onMenuClick("addProduct")}>
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Product Upload
         </Button>
            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Add Product Rams
         </Button>
            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Add Product Weight
         </Button>
            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
       Add Product Size
         </Button>
            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Add New Banner
         </Button>
            </li>
          </ul>
          </Collapse>
        </li>
         <li><Button  className={menuButtonClass("userList")}
          onClick={() => {  onMenuClick("userList"); }}>
         <span><PeopleIcon className='text-[#ff5252]'/></span>Users </Button>
         
        </li>
         <li><Button  className={menuButtonClass("ordersList")} 
         onClick={() => {  onMenuClick("orderList"); }}>
         <span><LocalShippingIcon className='text-[#ff5252]'/></span>Order </Button>
         
        </li>
         <li><Button className={menuButtonClass("banners")}
          onClick={() => { isOpenSubmenu(4); onMenuClick("banners"); }}>
         <span><ImageIcon className='text-[#ff5252]'/></span>Banners
         <span className='!ml-auto w-[30px] h-[30px] flex items-center justify-center '>
          {openDropdown===4 ? <ArrowDropDownIcon/>:<ArrowRightIcon/>}
          </span>
         
         </Button>
          <Collapse isOpened = {openDropdown === 4 ? true : false}  >
          <ul className='w-full'>
            <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]'
           onClick={() => onMenuClick("bannerList")}>
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
         Home Banners List
         </Button>
            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Add Home Banner
         </Button>
            </li>
            <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Home Banner List2
         </Button>
            </li>
            <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
         Add Banner
         </Button>
            </li>
           
          </ul>
          </Collapse>
        </li>
         <li><Button  className={menuButtonClass("blogs")} 
         onClick={() => { isOpenSubmenu(5); onMenuClick("blogs"); }}>
         <span><PeopleIcon className='text-[#ff5252]'/></span>Blogs
         <span className='!ml-auto w-[30px] h-[30px] flex items-center justify-center '>
          {openDropdown===5 ? <ArrowDropDownIcon/>:<ArrowRightIcon/>}
          </span>
         </Button>
          <Collapse isOpened = {openDropdown === 5 ? true : false}  >
          <ul className='w-full'>
            <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' 
           onClick={() => onMenuClick("blogList")} >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
         Blog List
         </Button>
            </li>
             <li className='w-full'>
            <Button className='w-full !pl-8  !uppercase flex gap-3
         !text-[#000000c4] !text-[12px]  !justify-start !font-[600] hover:!bg-[#f1f1f1]' >
         
         <span className='block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]   ' ></span>
        Add Blog
         </Button>
            </li>
          </ul>
          </Collapse>
        </li>
        <li><Button  className={menuButtonClass("manageLogo")}
         onClick={() => { isOpenSubmenu(0); onMenuClick("manageLogo"); }}>
         <span><DescriptionIcon className='text-[#ff5252]'/></span>Manage Logo </Button>
         
        </li>
        <li><Button className={menuButtonClass("logout")}
         onClick={() => { isOpenSubmenu(0); onMenuClick("logout"); }}>
         <span><LogoutIcon className='text-[#ff5252]'/></span>Logout</Button>
        </li>
       
    </ul>
                
      </nav>
    </aside>
  )
}

export default Sidebar




