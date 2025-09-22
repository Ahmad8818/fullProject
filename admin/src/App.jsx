import React, { useState } from 'react'
import Layout from './Components/Layout';
import DashboardPage from './Pages/DashBoard';
import ProductsPage from './Pages/Products';
// import Root from './Pages/Root'
import HomeSlidesPage from './Pages/HomeSlidesPage';
import OrdersPage from './Pages/OrdersPage';
import CategoryPage from './Pages/CategoryPage';
import AddCategoryPage from './Pages/AddCategoryPage';
import SubCategoryPage from './Pages/SubCategoryPage';
import AddSubCategoryPage from './Components/AddSubCategoryPage';
import AddProductPage from './Components/AddProductPage';
import AddHomeBannerPage from './Components/AddHomeBannerPage';
import UsersPage from './Components/UsersPage';
import BannerList from './Components/BannerList';
import BlogListPage from './Components/BlogListPage';
import Login from './Pages/Login/Login';
import { BiRegistered } from 'react-icons/bi';
import Register from './Pages/Register/Register';
import ForgotPass from './Pages/ForgotPassword/ForgotPass';
import Verify from "./Pages/Verify/index"
import OtpPage from './Pages/Verify/OtpPage';
import UserProfile from './Components/userProfile';
export default function App() {
 const [isAuthenticated, setIsAuthenticated] = useState(true); 
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState('login'); // State to manage current page

  
  const handleMenuClick = (menuItem) => {
   setActiveMenu(menuItem); // Still sets activeMenu for highlighting
    // Determine which page to show based on the clicked menu item
    if (menuItem === 'Dashboard') {
      setCurrentPage('Dashboard');
    } else if (menuItem === 'ProductList') { 
       setCurrentPage('Products');

    } else if (menuItem === 'orderList') { 
      setCurrentPage('orderList');
    }else if (menuItem === 'HomeBannerList') { 
  setCurrentPage('HomeBannerList');

  }  else if (menuItem === 'categoryList') { 
  setCurrentPage('categoryList');
  }  else if (menuItem === 'addCategory') { 
  setCurrentPage('addCategory');
  }  else if (menuItem === 'subCategory') { 
  setCurrentPage('subCategory');
   } else if (menuItem === 'addSubCategory') { 
   setCurrentPage('addSubCategory');
   }   else if (menuItem === 'addProduct') { 
   setCurrentPage('addProduct');
   } else if (menuItem === 'homeBanner') { 
   setCurrentPage('homeBanner');
   } else if (menuItem === 'addHomeBanner') { 
   setCurrentPage('addHomeBanner');
   }   else if (menuItem === 'userList') { 
   setCurrentPage('userList');
   }  else if (menuItem === 'bannerList') { 
   setCurrentPage('bannerList');
   } else if (menuItem === 'blogList') { 
   setCurrentPage('blogList');
   }  else if (menuItem === 'login') { 
   setCurrentPage('login');
   }  else if (menuItem === 'register') { 
   setCurrentPage('register');
   } else if (menuItem === 'forgotPass') { 
   setCurrentPage('forgotPass');
   } else if (menuItem === 'verify') { 
   setCurrentPage('verify');
   } else if (menuItem === 'logout') {
      setIsAuthenticated(false);
      setCurrentPage('login');
      setActiveMenu('Dashboard');
   }                                 
    // For other menu items, you would add more `else if` conditions
    // or a more robust routing solution (e.g., React Router if allowed).
  };



  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleAddProductClick = () => {
     console.log("Opening modal ✅");
   setCurrentPage('addProduct');
      
  };

  const handleBackToProductList = () => {
    setCurrentPage('Products');
  };
   const handleAddCategoryClick = () => {
    setCurrentPage('addCategory');
  };

  const handleBackToCategoryList = () => {
    setCurrentPage('categoryList');
  };
 const handleAddSubCategoryClick = () => {
    setCurrentPage('addSubCategory');
  };

  const handleBackToSubCategoryList = () => {
    setCurrentPage('subCategory');
  };
  const handleAddBannerClick = () => {
    setCurrentPage('addHomeBanner');
  };

  const handleBackToBannerList = () => {
    setCurrentPage('homeBanner');
  };
  const handleBackToRegister = () => {
    setCurrentPage('register');
  };
   const handleForgotPass = () => {
    
    console.log("forgot pass work")
    setCurrentPage('forgotPass');
  };
  const handleVerify =()=>{
    setCurrentPage('verify')
  }
  const handleLoginBack =()=>{
    setCurrentPage("login")
  }
  const handleUserProfile=()=>{
    console.log("Switching to userProfile page");
    setCurrentPage('userProfile')
  }
  return (
  <>
    {!isAuthenticated ? (
      <>
        {/* Public Pages Only */}
        {currentPage === 'login' && (
          <Login 
            onSingup={handleBackToRegister}
            onForgotPass={handleForgotPass}
            onVerify={handleVerify}
            onLoginSuccess={() => {
              setIsAuthenticated(true);
              setCurrentPage('Dashboard');
            }}
          />
        )}
        {currentPage === 'register' && <Register onLogin={handleLoginBack} />}
        {currentPage === 'forgotPass' && <ForgotPass />}
        {currentPage === 'verify' && <OtpPage onForgotPass={handleForgotPass} />}
      </>
    ) : (
      <Layout
        activeMenu={activeMenu}
        onMenuClick={handleMenuClick}
        openDropdown={activeMenu}
        isSidebarOpen={isSidebarOpen}
        handleSidebarToggle={handleSidebarToggle}
        handleUserProfile={handleUserProfile} 
      >
        {/* Private Pages */}
        {currentPage === 'Dashboard' && <DashboardPage onAddProductClick={handleAddProductClick} />}
        {currentPage === 'Products' && <ProductsPage onAddProductClick={handleAddProductClick} />}
        {currentPage === 'addProduct' && <AddProductPage onBackClick={handleBackToProductList} />}
        {currentPage === 'userList' && <UsersPage />}
        {currentPage === 'orderList' && <OrdersPage />}
        {currentPage === 'bannerList' && <BannerList />}
        {currentPage === 'homeBanner' && <HomeSlidesPage onAddBannerClick={handleAddBannerClick} />}
        {currentPage === 'addHomeBanner' && <AddHomeBannerPage onBackClick={handleBackToBannerList} />}
        {currentPage === 'categoryList' && <CategoryPage onAddCategoryClick={handleAddCategoryClick} />}
        {currentPage === 'addCategory' && <AddCategoryPage onBackClick={handleBackToCategoryList} />}
        {currentPage === 'subCategory' && <SubCategoryPage onAddSubCategoryClick={handleAddSubCategoryClick} />}
        {currentPage === 'addSubCategory' && <AddSubCategoryPage onBackClick={handleBackToSubCategoryList} />}
        {currentPage === 'blogList' && <BlogListPage />}
        {currentPage === 'userProfile' && <UserProfile onUserProfile={handleUserProfile} />}


        {/* <Root /> */}
      </Layout>
    )}
  </>
);
 




//       {currentPage === 'homeBanner' && <HomeSlidesPage onAddBannerClick={handleAddBannerClick} />}
//       {currentPage === 'addHomeBanner' && <AddHomeBannerPage onBackClick={handleBackToBannerList} />}      
//        {currentPage === 'categoryList' && <CategoryPage   onAddCategoryClick={handleAddCategoryClick}/>}
//        {currentPage === 'addCategory' && <AddCategoryPage onBackClick={handleBackToCategoryList} />}
//       {currentPage === 'subCategory' && <SubCategoryPage onAddSubCategoryClick={handleAddSubCategoryClick} />}
//        {currentPage === 'addSubCategory' && <AddSubCategoryPage onBackClick={handleBackToSubCategoryList} />}
//       {currentPage === 'blogList' && <BlogListPage  />}

//       {/* Add more page components here based on currentPage state */}
//           <Root/>     


      
//      </Layout>
//      </>
//    );
}









