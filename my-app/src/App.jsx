import "./App.css";
import "./responsive.css";
import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import Layout from "./Components/Layout";
import DashboardPage from "./Pages/DashBoard";
import ProductsPage from "./Pages/Product";
import OrdersPage from "./Pages/OrderPage";
import CategoryPage from "./Pages/CategoryPage";
import AddCategoryPage from "./Pages/AddCategoryPage";
import SubCategoryPage from "./Pages/SubCategoryPage ";
import AddSubCategoryPage from "./Components/SubCategory/AddSubCategoryPage";
import AddProductPage from "./Components/Product/AddProductPage";
import UsersPage from "./Components/UserPage";
import Login from "./Pages/Login/Login";
import Register from "./Pages/Register/Register";
import ForgotPass from "./Pages/ForgotPassword/ForgotPass";
import OtpPage from "./Pages/Verify/OtpPage";
import UserProfile from "./Components/UserProfile";
import toast, { Toaster } from 'react-hot-toast';
import { getData } from "./utils/api";
import CategorySection from "./Components/CategorySection";
import EditCategoryPage from "./Pages/EditCategoryPage ";
import { createContext } from 'react'
import SubCategoryShow from "./Pages/SubCategoryShow";
import ProductsSection from "./Components/ProductsSection";
import EditProductPage from "./Components/Product/EditProductPage";
import ProductDetail from "./Components/ProductDetail/index";
import AddProductRam from "./Components/Product/AddProductRam";
import AddProductWeight from "./Components/Product/AddProductWeight";
import AddHomeBanner from "./Components/HomeBanner/AddHomeBanner";
import BannerList from "./Components/HomeBanner/BannerList"
import HomeSliderSection from "./Components/HomeSlide/HomeSliderSection";
import AddHomeSlide from "./Components/HomeSlide/AddHomeSlide";
import EditHomeSlide from "./Components/HomeSlide/EditHomeSlide ";
import EditHomeBanner from "./Components/HomeBanner/EditHomeBanner"
import BannerListV2 from "./Components/HomeBannerV2/BannerListV2";
import AddHomeBannerV2 from "./Components/HomeBannerV2/AddHomeBannerV2";
import EditHomeBannerV2 from "./Components/HomeBannerV2/EditHomeBannerV2 ";
import BannerShow from "./Components/HomeBannerV2/BannerShow";
import BlogListPage from "./Components/Blogs/BlogListPage"
import AddBlog from "./Components/Blogs/AddBlog";
import EditBlog from "./Components/Blogs/EditBlog";
import AddLogoSlide from "./Components/ManageLogo/AddLogo";
import EditLogoSlide from "./Components/ManageLogo/EditLogoSlide ";
import LogoSection from "./Components/ManageLogo/LogoSection";
const myContext = createContext();

export default function App() {
  // const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("accessToken"));
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("");
  const navigate = useNavigate();
  const [userData , setUserData] = useState(null)
  const [catData,setCatData] = useState([])
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
 const location = useLocation(); // Add this hook

useEffect(() => {
  const path = location.pathname;
  
  if (path === "/") setActiveMenu("Dashboard");
  // Slides
  else if (path === "/Slides") setActiveMenu("homeSlideList");
  else if (path === "/addHomeSlides") setActiveMenu("addHomeSlide");
  // Categories
  else if (path === "/categories") setActiveMenu("categoryList");
  else if (path === "/subcategories") setActiveMenu("subCategoryList");
  else if (path === "/subcategories/add") setActiveMenu("addSubCategory");
  // Products
  else if (path === "/products") setActiveMenu("productList");
  else if (path === "/products/add") setActiveMenu("productUpload");
  else if (path === "/productRam") setActiveMenu("productRam");
  else if (path === "/productWeight") setActiveMenu("productWeight");
  // Users/Orders
  else if (path === "/users") setActiveMenu("userList");
  else if (path === "/orders") setActiveMenu("orderList");
  // Banners
  else if (path === "/banners") setActiveMenu("bannerList");
  else if (path === "/home-banners/add") setActiveMenu("addBanner");
  else if (path === "/bannersV2") setActiveMenu("bannerListV2");
  else if (path === "/home-bannersV2/add") setActiveMenu("addBannerV2");
  // Blogs
  else if (path === "/blogs") setActiveMenu("blogList");
  else if (path === "/addBlogs") setActiveMenu("addBlog");
  // Logo
  else if (path === "/addLogo") setActiveMenu("addLogo");
  else if (path === "/logo") setActiveMenu("logoSection");

}, [location.pathname]);

   const handleSidebarToggle = () => {
    setIsSidebarOpen((prev) => !prev);
  };



const logout = (menuName )=>{
  if (menuName === "logout") {
    setIsAuthenticated(false); // log out the user
    navigate("/login");
}
}
  const handleMenuClick = (menuName, path) => {
  if (menuName === "Logout") {
    setIsAuthenticated(false); // log out
    navigate("/login");        // redirect to login
  } else {
    setActiveMenu(menuName);   // normal menu click
    if (path) navigate(path);  // navigate to route if provided
  }
};

const alertBox = (type, msg )=>{
  if(type==='success'){
    toast.success(msg)
  }
  if(type==="error"){
    toast.error(msg)
  }
}
// useEffect(  ()=>{
//    const token = localStorage.getItem("accessToken")
//    if(token !==undefined && token !== null && token !== ""){
//     setIsAuthenticated(true)
//     getData(`/api/user/userDetails`).then((res) => {
//       setUserData(res.data);
//       console.log(res?.response?.data);
//       if(res?.response?.data?.error === true){
//         if(res?.response?.data?.message === "jwt expired"  ){
//           // setIsAuthentication(false)
//            localStorage.removeItem("accessToken")
//            localStorage.removeItem("refreshToken")
//            navigate("/login")
//           alertBox("error","your session is Closed please login again")
           
//         }
//       }
//       if(res?.response?.data?.error === true){
//         if(res?.response?.data?.message === "Provide Token || You have not login"){
//            localStorage.removeItem("accessToken")
//            localStorage.removeItem("refreshToken")
//           alertBox("error","your session is Closed please login again")
//            setIsAuthenticated(false)
//         }
//       }
//     })
//    }else{
//     setIsAuthenticated(false)
//    }

//     },[isAuthenticated, navigate])
 
useEffect(() => {
    const fetchUser = async () => {
        const token = localStorage.getItem("accessToken");

        // Check if token exists and isn't just a string "undefined"
        if (token && token !== "undefined") {
            setIsAuthenticated(true);
            
            try {
                const res = await getData(`/api/user/userDetails`);
                
                // If getData returns the data directly
                if (res?.data) {
                    setUserData(res.data);
                }

                // Handling errors from the response
                const errorData = res?.response?.data;
                if (errorData?.error === true) {
                    const msg = errorData.message;
                    
                    if (msg === "jwt expired" || msg === "Provide Token || You have not login") {
                        localStorage.removeItem("accessToken");
                        localStorage.removeItem("refreshToken");
                        setIsAuthenticated(false);
                        navigate("/login");
                        alertBox("error", "Your session is closed, please login again");
                    }
                }
            } catch (err) {
                console.error("Fetch user error:", err);
                setIsAuthenticated(false);
            }
        } else {
            setIsAuthenticated(false);
        }
    };

    fetchUser();
}, [navigate]); // Removed isAuthenticated from deps to avoid infinite loops
useEffect(()=>{
  getCat()
  const handleResize = ()=>{
  setWindowWidth(window.innerWidth)
}
  window.addEventListener("resize", handleResize);
  return ()=>{
    window.removeEventListener("resize", handleResize)
  }
  },[])
  const getCat = ()=>{
    getData("/api/category/").then((res)=>{
  setCatData(res?.data)
  })
  }
const handleUserProfile = () => navigate("/profile");
const handleEditCategory = (categoryId) => {
    navigate(`/editCategories/${categoryId}`);
  };
  const values ={
    catData,
    setCatData,
    alertBox,
    getCat,
    userData,
    windowWidth,
    setWindowWidth,
  }
  return (
    <>
         <myContext.Provider value={values}>  
      {!isAuthenticated ? (
        // Public Routes
        
        <Routes>
          <Route
            path="/login"
            element={
              <Login
              user={userData}
               alertBox={alertBox}
               onSingup={() => navigate("/register")}
               onForgotPass={() => navigate("/forgot-password")}
               onVerify={() => navigate("/verify")}
               onLoginSuccess={() => setIsAuthenticated(true)}
              />
            }
          />
          <Route path="/register" element={<Register alertBox={alertBox} />} />
          <Route path="/forgot-password" element={<ForgotPass alertBox={alertBox} />} />
          <Route path="/verify" element={<OtpPage alertBox={alertBox} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        // Private Routes inside Layout
        <Layout
        activeMenu={activeMenu}
        onMenuClick={handleMenuClick}
        onLogout={logout}
        isSidebarOpen={isSidebarOpen}
        handleSidebarToggle={handleSidebarToggle}
        handleUserProfile={handleUserProfile}
        userData={userData}
        setIsAuthenticated = {setIsAuthenticated}
        windowWidth={windowWidth}
        setWindowWidth={setWindowWidth}
        >
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/add" element={<AddProductPage />} />
            <Route path="/productsSection" element={<ProductsSection />} />
            <Route path="/editProduct/:id" element={<EditProductPage />} />
            <Route path='/productDetail/:id' exact={false} element={<ProductDetail/>} ></Route>
            <Route path='/productRam' exact={false} element={<AddProductRam/>} ></Route>
            <Route path='/productWeight' exact={false} element={<AddProductWeight/>} ></Route>
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/categories" element={<CategoryPage />} />
            <Route path="/categoriesSection" element={<CategorySection    alertBox={alertBox} />} />
            <Route path="/categories/add" element={<AddCategoryPage alertBox={alertBox} />} />
            <Route path="/editCategories/:id" element={<EditCategoryPage />} />            
            <Route path="/subCategoriesShow" element={<SubCategoryShow />} />
            <Route path="/subcategories" element={<SubCategoryPage  />} />
            <Route path="/subcategories/add" element={<AddSubCategoryPage />} />
            <Route path="/slides" element={<HomeSliderSection />} />
            <Route path="/addHomeSlides" element={<AddHomeSlide />} />
            <Route path="/editHomeSlide/:id" element={<EditHomeSlide />} />
            <Route path="/banners" element={<BannerList/>} />
            <Route path="/home-banners/add" element={<AddHomeBanner />} />
            <Route path="/editHomeBanner/:id" element={<EditHomeBanner />} />
            <Route path="/bannersV2" element={<BannerListV2/>} />
            <Route path="/home-bannersV2/add" element={<AddHomeBannerV2 />} />
            <Route path="/editHomeBannerV2/:id" element={<EditHomeBannerV2 />} />
            <Route path='/homeBanner/:id' exact={false} element={<BannerShow/>} ></Route>
            <Route path="/blogs" element={<BlogListPage />} />
            <Route path="/addBlogs" element={<AddBlog />} />
            <Route path="/editBlogs/:id" element={<EditBlog />} />
            <Route path="/users" element={<UsersPage />} />
             <Route path="/logo" element={<LogoSection />} />
            <Route path="/addLogo" element={<AddLogoSlide />} />
            <Route path="/editLogo/:id" element={<EditLogoSlide />} />
            <Route path="/profile" element={<UserProfile userData={userData} alertBox={alertBox} isAuthenticated={isAuthenticated}  />} />
            <Route path="*" element={<Navigate to="/" />} />



          </Routes>
        </Layout>
       
      )}
       </myContext.Provider>
        <Toaster/>  

    </>
  );
}
export { myContext}
