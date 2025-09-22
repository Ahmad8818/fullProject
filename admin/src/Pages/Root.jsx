// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Layout from './Components/Layout';
// import DashboardPage from './Pages/DashBoard';
// import ProductsPage from './Pages/Products';
// import AddProductPage from './Components/AddProductPage';
// import OrdersPage from './Pages/OrdersPage';
// import CategoryPage from './Pages/CategoryPage';
// import AddCategoryPage from './Pages/AddCategoryPage';
// import SubCategoryPage from './Pages/SubCategoryPage';
// import AddSubCategoryPage from './Components/AddSubCategoryPage';
// import HomeSlidesPage from './Pages/HomeSlidesPage';
// import AddHomeBannerPage from './Components/AddHomeBannerPage';
// import UsersPage from './Components/UsersPage';
// import BannerList from './Components/BannerList';
// import BlogListPage from './Components/BlogListPage';
// import Login from './Pages/Login/Login';
// import Register from './Pages/Register/Register';
// import ForgotPass from './Pages/ForgotPassword/ForgotPass';
// import OtpPage from './Pages/Verify/OtpPage';

// export default function Root() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forgot-password" element={<ForgotPass />} />
//         <Route path="/verify" element={<OtpPage />} />

//         {/* Protected Area - Layout with sidebar and header */}
//         <Route path="/" element={<Layout />}>
//           <Route index element={<DashboardPage />} />
//           <Route path="products" element={<ProductsPage />} />
//           <Route path="products/add" element={<AddProductPage />} />
//           <Route path="orders" element={<OrdersPage />} />
//           <Route path="category" element={<CategoryPage />} />
//           <Route path="category/add" element={<AddCategoryPage />} />
//           <Route path="subcategory" element={<SubCategoryPage />} />
//           <Route path="subcategory/add" element={<AddSubCategoryPage />} />
//           <Route path="banners" element={<HomeSlidesPage />} />
//           <Route path="banners/add" element={<AddHomeBannerPage />} />
//           <Route path="users" element={<UsersPage />} />
//           <Route path="banner-list" element={<BannerList />} />
//           <Route path="blogs" element={<BlogListPage />} />
//         </Route>

//         {/* Catch All */}
//         <Route path="*" element={<Navigate to="/login" replace />} />
//       </Routes>
//     </Router>
//   );
// }