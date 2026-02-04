
// import React, { useState } from 'react'
// import DashboardIcon from '@mui/icons-material/Dashboard';
// import SlideshowIcon from '@mui/icons-material/Slideshow';
// import CategoryIcon from '@mui/icons-material/Category';
// import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
// import PeopleIcon from '@mui/icons-material/People';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import ImageIcon from '@mui/icons-material/Image';
// import DescriptionIcon from '@mui/icons-material/Description';
// import LogoutIcon from '@mui/icons-material/Logout';
// import { Button } from '@mui/material';
// import ArrowRightIcon from '@mui/icons-material/ArrowRight'; 
// import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// import { Collapse } from 'react-collapse';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { getData } from '../utils/api';

// const Sidebar = ({ activeMenu, onMenuClick, isSidebarOpen, onLogout , setIsAuthenticated }) => {
//  const [anchorEl, setAnchorEl] = React.useState(null);
//  const location = useLocation();
// const navigate = useNavigate();
//   const isOpenSubmenu = (index) => {
//     setOpenDropdown(openDropdown === index ? null : index);
//   };
// const logout = async ()=>{
//   setAnchorEl(null);
//   await getData(`/api/user/logout?token=${localStorage.getItem('accessToken')}`,{withCredentials: true}).then((res)=>{
//     setIsAuthenticated(false);
//     localStorage.removeItem("accessToken")
//     localStorage.removeItem("refreshToken")
//     navigate("/login")
//   })
// }

// const getInitialDropdown = () => {
//     const path = window.location.pathname;
//     if (path.includes("/products") || path.includes("/productRam")) return 3;
//     if (path.includes("/categories") || path.includes("/subcategories")) return 2;
//     if (path.includes("/slides")) return 1;
//     if (path.includes("/banners")) return 4;
//     return null;
//   };
//   const [openDropdown, setOpenDropdown] = useState(getInitialDropdown());

//   //  Parent menus stay gray
//   const menuButtonClass = (menuName) => `
//     w-full !uppercase flex gap-3 !text-[14px] !justify-start !font-bold !m-1 rounded-lg normal-case transition-colors duration-200
//     ${activeMenu === menuName ? '!bg-[#f1f1f1] !text-gray-700' : '!text-gray-600 hover:!bg-gray-100'}
//   `;

//   //  Submenus highlight in red
//   const subMenuButtonClass = (menuName) => `
//     w-full !pl-8 !uppercase flex gap-3 !text-[12px] !justify-start !font-[600] !p-2 rounded-lg normal-case transition-colors duration-200
//     ${activeMenu === menuName ? '!bg-[#f1f1f1] !text-[#ff5252]' : '!text-gray-500 hover:!bg-gray-100'}
//   `;

//   return (
//     <aside
//       className={`bg-white shadow-lg h-full !p-2 rounded-r-lg !transition-all !duration-500 overflow-y-scroll  ${
//         isSidebarOpen ? '!w-64' : '!w-0 overflow-hidden'
//       } md:w-64`}
//     >
//       {/* Logo */}
//       <div className={`flex items-center !mb-10 ${isSidebarOpen ? '' : 'hidden'}`}>
//         <img
//           src="https://placehold.co/40x40/000000/FFFFFF?text=CS"
//           alt="ClassyShop Logo"
//           className="rounded-full !mr-3"
//         />
//         <h1 className="text-xl font-bold text-gray-800">
//           CLASSYSHOP
//           <br />
//           <span className="text-sm font-normal">BIG MEGA STORE</span>
//         </h1>
//       </div>

//       {/* Sidebar Navigation */}
//       <nav className={isSidebarOpen ? '' : 'hidden'   }>
//         <ul className="!mt-4">
//           {/* Dashboard */}
//           <li>
//             <Button
//               className={menuButtonClass('Dashboard')}
//               // onClick={() => onMenuClick('Dashboard')}
//                onClick={() => onMenuClick("Dashboard", "/")}
//             >
//               <span><DashboardIcon className="text-[#ff5252]" /></span>
//               Dashboard
//             </Button>
//           </li>

//           {/* Home Slides */}
//           <li>
//             <Button
//               className={menuButtonClass('Home Slides')}
//               onClick={() => {
//                 isOpenSubmenu(1);
//                 onMenuClick('Home Slides',null,true);
//               }}
//             >
//               <span><SlideshowIcon className="text-[#ff5252]" /></span>
//               Home Slides
//               <span className="!ml-auto w-[30px] h-[30px] flex items-center justify-center">
//                 {openDropdown === 1 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}
//               </span>
//             </Button>

//             <Collapse isOpened={openDropdown === 1}>
//               <ul className="w-full">
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('homeBanner')}
//                     onClick={() => onMenuClick("Home Slide List", "/Slides")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Home Slide List
//                   </Button>
//                 </li>
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('addHomeBanner')}
//                      onClick={() => onMenuClick("Add Home Slide", "/addHomeSlides")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Add Home  Slide
//                   </Button>
//                 </li>
//               </ul>
//             </Collapse>
//           </li>

//           {/* Category */}
//           <li>
//             <Button
//               className={menuButtonClass('Category')}
//               onClick={() => {
//                 isOpenSubmenu(2);
//                 onMenuClick('Category',null,true);
//               }}
//             >
//               <span><CategoryIcon className="text-[#ff5252]" /></span>
//               Category
//               <span className="!ml-auto w-[30px] h-[30px] flex items-center justify-center">
//                 {openDropdown === 2 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}
//               </span>
//             </Button>

//             <Collapse isOpened={openDropdown === 2}>
//               <ul className="w-full">
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('categoryList')}
//                       onClick={() => onMenuClick("Category List", "/categories")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Category List
//                   </Button>
//                 </li>
//                 {/* <li>
//                   <Button
//                     className={subMenuButtonClass('addCategory')}
//                     onClick={() => onMenuClick("Add Category", "/categories/add")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Add New Category
//                   </Button>
//                 </li> */}
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('subCategory')}
//                      onClick={() => onMenuClick("Sub Category List", "/subcategories")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Sub Category List
//                   </Button>
//                 </li>
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('addSubCategory')}
//                      onClick={() => onMenuClick("Sub Category List", "/subcategories/add")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Add New SubCategory
//                   </Button>
//                 </li>
//               </ul>
//             </Collapse>
//           </li>

//           {/* Products */}
//           <li>
//             <Button
//               className={menuButtonClass('Products')}
//               onClick={() => {
//                 isOpenSubmenu(3);
//                 onMenuClick('Products',null,true);
//               }}
//             >
//               <span><ShoppingCartIcon className="text-[#ff5252]" /></span>
//               Products
//               <span className="!ml-auto w-[30px] h-[30px] flex items-center justify-center">
//                 {openDropdown === 3 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}
//               </span>
//             </Button>

//             <Collapse isOpened={openDropdown === 3}>
//               <ul className="w-full">
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('ProductList')}
//                      onClick={() => onMenuClick("Products List", "/products")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Products List
//                   </Button>
//                 </li>
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('addProduct')}
//                      onClick={() => onMenuClick("Products List", "/products/add")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Product Upload
//                   </Button>
//                 </li>
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('addProduct')}
//                      onClick={() => onMenuClick("Products List", "/productRam")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Product Ram
//                   </Button>
//                 </li>
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('addProduct')}
//                      onClick={() => onMenuClick("Products List", "/productWeight")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Product Weight
//                   </Button>
//                 </li>
//               </ul>
//             </Collapse>
//           </li>

//           {/* Users */}
//           <li>
//             <Button
//               className={menuButtonClass('userList')}
//              onClick={() => onMenuClick("Users", "/users")}
//             >
//               <span><PeopleIcon className="text-[#ff5252]" /></span>
//               Users
//             </Button>
//           </li>

//           {/* Orders */}
//           <li>
//             <Button
//               className={menuButtonClass('ordersList')}
//               onClick={() => onMenuClick('orderList', "/orders")}
//             >
//               <span><LocalShippingIcon className="text-[#ff5252]" /></span>
//               Orders
//             </Button>
//           </li>

//           {/* Banners */}
//           <li>
//             <Button
//               className={menuButtonClass('banners')}
//               onClick={() => {
//                 isOpenSubmenu(4);
//                 onMenuClick('banners',null,true);
//               }}
//             >
//               <span><ImageIcon className="text-[#ff5252]" /></span>
//               Banners
//               <span className="!ml-auto w-[30px] h-[30px] flex items-center justify-center">
//                 {openDropdown === 4 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}
//               </span>
//             </Button>

//             <Collapse isOpened={openDropdown === 4}>
//               <ul className="w-full">
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('bannerList')}
//                      onClick={() => onMenuClick("Banner List", "/banners")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Home Banners List
//                   </Button>
//                 </li>
//                 <li>
//                   <Button className={subMenuButtonClass('addBanner')}
//                    onClick={() => onMenuClick("Banner List", "/home-banners/add")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Add Home Banner
//                   </Button>
//                 </li>
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('bannerList')}
//                      onClick={() => onMenuClick("Banner List", "/bannersV2")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Home Banners List V2
//                   </Button>
//                 </li>
//                  <li>
//                   <Button className={subMenuButtonClass('addBanner')}
//                    onClick={() => onMenuClick("Banner List", "/home-bannersV2/add")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Add Home Banner V2
//                   </Button>
//                 </li>
//               </ul>
//             </Collapse>
//           </li>

//           {/* Blogs */}
//           <li>
//             <Button
//               className={menuButtonClass('blogs')}
//               onClick={() => {
//                 isOpenSubmenu(5);
//                 onMenuClick('blogs',null,true);
//               }}
              
//             >
//               <span><PeopleIcon className="text-[#ff5252]" /></span>
//               Blogs
//               <span className="!ml-auto w-[30px] h-[30px] flex items-center justify-center">
//                 {openDropdown === 5 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}
//               </span>
//             </Button>

//             <Collapse isOpened={openDropdown === 5}>
//               <ul className="w-full">
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('blogList')}
//                      onClick={() => onMenuClick("Blog List", "/blogs")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Blog List
//                   </Button>
//                 </li>
//                 <li>
//                   <Button className={subMenuButtonClass('addBlog')}
//                    onClick={() => onMenuClick("Blog List", "/addBlogs")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Add Blog
//                   </Button>
//                 </li>
//               </ul>
//             </Collapse>
//           </li>

//           {/* Manage Logo */}
//           <li>
//             <Button
//               className={menuButtonClass('manageLogo')}
//              onClick={() =>{   onMenuClick("Manage Logo", null,true) 
//               isOpenSubmenu(6)
//               }}
//             >
//               <span><DescriptionIcon className="text-[#ff5252]" /></span>
//               Manage Logo
//               <span className="!ml-auto w-[30px] h-[30px] flex items-center justify-center">
//                 {openDropdown === 6 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}
//               </span>
//             </Button>
//             <Collapse isOpened={openDropdown === 6}>
//               <ul className="w-full">
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('Add Logo')}
//                     onClick={() => onMenuClick("Add Logo", "/addLogo")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                     Add Logo
//                   </Button>
//                 </li>
//                 <li>
//                   <Button
//                     className={subMenuButtonClass('logo List')}
//                      onClick={() => onMenuClick("logo List", "/logo")}
//                   >
//                     <span className="block w-[5px] h-[5px] rounded-full bg-[rgba(0,0,0,0.1)]"></span>
//                      Logo Section
//                   </Button>
//                 </li>
//               </ul>
//             </Collapse>
//           </li>

//           {/* Logout */}
//           <li>
//              <Button
//               className={menuButtonClass('logout')}
//               // onClick={() => onLogout('logout')}
//               onClick={logout}
//             >
//               <span><LogoutIcon className="text-[#ff5252]" /></span>
//               Logout
//             </Button>
           
//           </li>
//         </ul>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;

import React, { useState, useEffect } from 'react';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import CategoryIcon from '@mui/icons-material/Category';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ImageIcon from '@mui/icons-material/Image';
import DescriptionIcon from '@mui/icons-material/Description';
import LogoutIcon from '@mui/icons-material/Logout';
import { Button } from '@mui/material';
import ArrowRightIcon from '@mui/icons-material/ArrowRight'; 
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Collapse } from 'react-collapse';
import { useLocation, useNavigate } from 'react-router-dom';
import { getData } from '../utils/api';

const Sidebar = ({ activeMenu, onMenuClick, isSidebarOpen, setIsAuthenticated }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine which dropdown should be open based on current URL
  const getInitialDropdown = () => {
    const path = window.location.pathname;
    if (path.includes("/Slides") || path.includes("/addHomeSlides")) return 1;
    if (path.includes("/categories") || path.includes("/subcategories")) return 2;
    if (path.includes("/products") || path.includes("/productRam") || path.includes("/productWeight")) return 3;
    if (path.includes("/banners") || path.includes("/home-banners")) return 4;
    if (path.includes("/blogs") || path.includes("/addBlogs")) return 5;
    if (path.includes("/logo") || path.includes("/addLogo")) return 6;
    return null;
  };

  const [openDropdown, setOpenDropdown] = useState(getInitialDropdown());

  // Sync dropdown state if the user navigates via other means (e.g., browser back button)
  useEffect(() => {
    setOpenDropdown(getInitialDropdown());
  }, [location.pathname]);

  const isOpenSubmenu = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const logout = async () => {
    await getData(`/api/user/logout?token=${localStorage.getItem('accessToken')}`, { withCredentials: true }).then(() => {
      setIsAuthenticated(false);
      localStorage.clear();
      navigate("/login");
    });
  };

  const menuButtonClass = (menuName) => `
    w-full !uppercase flex gap-3 !text-[14px] !justify-start !font-bold !m-1 rounded-lg normal-case transition-colors duration-200
    ${activeMenu === menuName ? '!bg-[#f1f1f1] !text-gray-700' : '!text-gray-600 hover:!bg-gray-100'}
  `;

  const subMenuButtonClass = (menuName) => `
    w-full !pl-8 !uppercase flex gap-3 !text-[12px] !justify-start !font-[600] !p-2 rounded-lg normal-case transition-colors duration-200
    ${activeMenu === menuName ? '!bg-[#f1f1f1] !text-[#ff5252]' : '!text-gray-500 hover:!bg-gray-100'}
  `;

  return (
    <aside className={`bg-white shadow-lg h-full !p-2 rounded-r-lg !transition-all !duration-500 overflow-y-scroll ${isSidebarOpen ? '!w-64' : '!w-0 overflow-hidden'} md:w-64`}>
      <div className={`flex items-center !mb-10 ${isSidebarOpen ? '' : 'hidden'}`}>
        <img src="https://placehold.co/40x40/000000/FFFFFF?text=CS" alt="Logo" className="rounded-full !mr-3" />
        <h1 className="text-xl font-bold text-gray-800">CLASSYSHOP<br /><span className="text-sm font-normal">BIG MEGA STORE</span></h1>
      </div>

      <nav className={isSidebarOpen ? '' : 'hidden'}>
        <ul className="!mt-4">
          
          {/* 0. Dashboard */}
          <li>
            <Button className={menuButtonClass('Dashboard')} onClick={() => onMenuClick("Dashboard", "/")}>
              <span><DashboardIcon className="text-[#ff5252]" /></span> Dashboard
            </Button>
          </li>

          {/* 1. Home Slides */}
          <li>
            <Button className={menuButtonClass('HomeSlidesParent')} onClick={() => isOpenSubmenu(1)}>
              <span><SlideshowIcon className="text-[#ff5252]" /></span> Home Slides
              <span className="!ml-auto">{openDropdown === 1 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}</span>
            </Button>
            <Collapse isOpened={openDropdown === 1}>
              <ul className="w-full">
                <li><Button className={subMenuButtonClass('homeSlideList')} onClick={() => onMenuClick("homeSlideList", "/Slides")}>Home Slide List</Button></li>
                <li><Button className={subMenuButtonClass('addHomeSlide')} onClick={() => onMenuClick("addHomeSlide", "/addHomeSlides")}>Add Home Slide</Button></li>
              </ul>
            </Collapse>
          </li>

          {/* 2. Category */}
          <li>
            <Button className={menuButtonClass('CategoryParent')} onClick={() => isOpenSubmenu(2)}>
              <span><CategoryIcon className="text-[#ff5252]" /></span> Category
              <span className="!ml-auto">{openDropdown === 2 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}</span>
            </Button>
            <Collapse isOpened={openDropdown === 2}>
              <ul className="w-full">
                <li><Button className={subMenuButtonClass('categoryList')} onClick={() => onMenuClick("categoryList", "/categories")}>Category List</Button></li>
                <li><Button className={subMenuButtonClass('subCategoryList')} onClick={() => onMenuClick("subCategoryList", "/subcategories")}>Sub Category List</Button></li>
                <li><Button className={subMenuButtonClass('addSubCategory')} onClick={() => onMenuClick("addSubCategory", "/subcategories/add")}>Add New SubCategory</Button></li>
              </ul>
            </Collapse>
          </li>

          {/* 3. Products */}
          <li>
            <Button className={menuButtonClass('ProductsParent')} onClick={() => isOpenSubmenu(3)}>
              <span><ShoppingCartIcon className="text-[#ff5252]" /></span> Products
              <span className="!ml-auto">{openDropdown === 3 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}</span>
            </Button>
            <Collapse isOpened={openDropdown === 3}>
              <ul className="w-full">
                <li><Button className={subMenuButtonClass('productList')} onClick={() => onMenuClick("productList", "/products")}>Products List</Button></li>
                <li><Button className={subMenuButtonClass('productUpload')} onClick={() => onMenuClick("productUpload", "/products/add")}>Product Upload</Button></li>
                <li><Button className={subMenuButtonClass('productRam')} onClick={() => onMenuClick("productRam", "/productRam")}>Product Ram</Button></li>
                <li><Button className={subMenuButtonClass('productWeight')} onClick={() => onMenuClick("productWeight", "/productWeight")}>Product Weight</Button></li>
              </ul>
            </Collapse>
          </li>

          {/* 4. Users */}
          <li>
            <Button className={menuButtonClass('userList')} onClick={() => onMenuClick("userList", "/users")}>
              <span><PeopleIcon className="text-[#ff5252]" /></span> Users
            </Button>
          </li>

          {/* 5. Orders */}
          <li>
            <Button className={menuButtonClass('orderList')} onClick={() => onMenuClick("orderList", "/orders")}>
              <span><LocalShippingIcon className="text-[#ff5252]" /></span> Orders
            </Button>
          </li>

          {/* 6. Banners */}
          <li>
            <Button className={menuButtonClass('BannersParent')} onClick={() => isOpenSubmenu(4)}>
              <span><ImageIcon className="text-[#ff5252]" /></span> Banners
              <span className="!ml-auto">{openDropdown === 4 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}</span>
            </Button>
            <Collapse isOpened={openDropdown === 4}>
              <ul className="w-full">
                <li><Button className={subMenuButtonClass('bannerList')} onClick={() => onMenuClick("bannerList", "/banners")}>Home Banners List</Button></li>
                <li><Button className={subMenuButtonClass('addBanner')} onClick={() => onMenuClick("addBanner", "/home-banners/add")}>Add Home Banner</Button></li>
                <li><Button className={subMenuButtonClass('bannerListV2')} onClick={() => onMenuClick("bannerListV2", "/bannersV2")}>Home Banners List V2</Button></li>
                <li><Button className={subMenuButtonClass('addBannerV2')} onClick={() => onMenuClick("addBannerV2", "/home-bannersV2/add")}>Add Home Banner V2</Button></li>
              </ul>
            </Collapse>
          </li>

          {/* 7. Blogs */}
          <li>
            <Button className={menuButtonClass('BlogsParent')} onClick={() => isOpenSubmenu(5)}>
              <span><PeopleIcon className="text-[#ff5252]" /></span> Blogs
              <span className="!ml-auto">{openDropdown === 5 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}</span>
            </Button>
            <Collapse isOpened={openDropdown === 5}>
              <ul className="w-full">
                <li><Button className={subMenuButtonClass('blogList')} onClick={() => onMenuClick("blogList", "/blogs")}>Blog List</Button></li>
                <li><Button className={subMenuButtonClass('addBlog')} onClick={() => onMenuClick("addBlog", "/addBlogs")}>Add Blog</Button></li>
              </ul>
            </Collapse>
          </li>

          {/* 8. Manage Logo */}
          <li>
            <Button className={menuButtonClass('LogoParent')} onClick={() => isOpenSubmenu(6)}>
              <span><DescriptionIcon className="text-[#ff5252]" /></span> Manage Logo
              <span className="!ml-auto">{openDropdown === 6 ? <ArrowDropDownIcon /> : <ArrowRightIcon />}</span>
            </Button>
            <Collapse isOpened={openDropdown === 6}>
              <ul className="w-full">
                <li><Button className={subMenuButtonClass('addLogo')} onClick={() => onMenuClick("addLogo", "/addLogo")}>Add Logo</Button></li>
                <li><Button className={subMenuButtonClass('logoSection')} onClick={() => onMenuClick("logoSection", "/logo")}>Logo Section</Button></li>
              </ul>
            </Collapse>
          </li>

          {/* 9. Logout */}
          <li>
            <Button className={menuButtonClass('logout')} onClick={logout}>
              <span><LogoutIcon className="text-[#ff5252]" /></span> Logout
            </Button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;







