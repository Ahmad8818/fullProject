// import React, { useContext } from "react";
// import Sidebar from "./Sidebar";
// import Header from "./Header";
// import EditCategoryPage from "../Pages/EditCategoryPage ";
// import { myContext } from "../App";

// const Layout = ({
// children,
// activeMenu,
// onMenuClick,
// isSidebarOpen,
// handleSidebarToggle,
// handleUserProfile,
// onLogout,
// userData,
// setIsAuthenticated
// }) => {
//     const context = useContext(myContext)
// return (
// <div className="flex h-screen bg-gray-100 font-inter w-full overflow-hidden">
// {/* Sidebar */}
// <span className={`${context?.windowWidth > 992}`}>
// <Sidebar
// activeMenu={activeMenu}
// onMenuClick={onMenuClick}
// isSidebarOpen={isSidebarOpen}
// onLogout={onLogout}
// setIsAuthenticated={setIsAuthenticated}
// />
// </span>



// {/* Main content */}
// <main
// className={`transition-all duration-300 overflow-y-auto h-full flex-1 p-4 md:p-4`}
// >
// <Header
// className="sticky top-0 left-80 right-10 z-50  bg-white shadow-sm"
// handleSidebarToggle={handleSidebarToggle}
// onMenuClick={onMenuClick}
// onUserProfile={handleUserProfile}
// userData={userData}
// />


// {children}
// </main>
// </div>
// );
// };


// export default Layout;

// import React, { useContext, useEffect, useState } from "react";
// import Sidebar from "./Sidebar";
// import Header from "./Header";
// import { myContext } from "../App";

// const Layout = ({
//   children,
//   activeMenu,
//   onMenuClick,
//   isSidebarOpen,
//   handleSidebarToggle,
//   handleUserProfile,
//   onLogout,
//   userData,
//   setIsAuthenticated
// }) => {
//   const context = useContext(myContext);
//   const [windowWidth, setWindowWidth] = useState(window.innerWidth);

//   useEffect(() => {
//     const handleResize = () => setWindowWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Hide sidebar automatically on mobile
//   const isMobile = windowWidth <= 768;

//   return (
//     <div className="flex h-screen bg-gray-100 font-inter w-full overflow-hidden">
//       {/* Sidebar */}
//       {!isMobile && isSidebarOpen && (
//         <Sidebar
//           activeMenu={activeMenu}
//           onMenuClick={onMenuClick}
//           isSidebarOpen={isSidebarOpen}
//           onLogout={onLogout}
//           setIsAuthenticated={setIsAuthenticated}
//         />
//       )}

//       {/* Sidebar for mobile (overlay style) */}
//       {isMobile && isSidebarOpen && (
//         <div className="fixed inset-0 z-50 flex">
//           <div className={`w-64 bg-white shadow-lg
//           ${isSidebarOpen === true } `}>
//             <Sidebar
//               activeMenu={activeMenu}
//               onMenuClick={onMenuClick}
//               isSidebarOpen={isSidebarOpen}
//               onLogout={onLogout}
//               setIsAuthenticated={setIsAuthenticated}
//             />
//           </div>
//           {/* Overlay background */}
//           <div
//             className="flex-1 bg-black bg-opacity-40"
//             onClick={handleSidebarToggle}
//           ></div>
//         </div>
//       )}

//       {/* Main content */}
//       <main
//         className={`transition-all duration-300 overflow-y-auto h-full flex-1 p-4 md:p-4 ${
//           !isMobile && isSidebarOpen ? "ml-0" : "ml-0"
//         }`}
//       >
//         <Header
//           className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm"
//           handleSidebarToggle={handleSidebarToggle}
//           onMenuClick={onMenuClick}
//           onUserProfile={handleUserProfile}
//           userData={userData}
//         />

//         {children}
//       </main>
//     </div>
//   );
// };

// export default Layout;


import React, { useContext, useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { myContext } from "../App";

const Layout = ({
  children,
  activeMenu,
  onMenuClick,
  isSidebarOpen,
  handleSidebarToggle,
  handleUserProfile,
  onLogout,
  userData,
  setIsAuthenticated
}) => {
  const context = useContext(myContext);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [sidebarVisible, setSidebarVisible] = useState(isSidebarOpen); // local control
   const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    //   Automatically close sidebar on mobile screens
    if (window.innerWidth <= 768) {
      setSidebarVisible(false);
    } else {
      setSidebarVisible(true);
    }

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  //  If screen changes (resize), update visibility dynamically
  useEffect(() => {
    if (windowWidth <= 768) {
      setSidebarVisible(false);
    } else {
      setSidebarVisible(true);
    }
  }, [windowWidth]);

  const isMobile = windowWidth <= 768;

  const toggleSidebar = () => {
    setSidebarVisible((prev) => !prev);
    if (handleSidebarToggle) handleSidebarToggle();
  };

  const handleMenuClick = (menuName, path, isDropdownParent = false) => {
    onMenuClick(menuName, path);
    if (isMobile && !isDropdownParent) {
      setSidebarVisible(false);
    }
  };
  return (
    <div className="flex h-screen bg-gray-100 font-inter w-full overflow-hidden ">
      {/* Sidebar for Desktop */}
      {!isMobile && sidebarVisible && (
        <Sidebar
          activeMenu={activeMenu}
          onMenuClick={onMenuClick}
          isSidebarOpen={sidebarVisible}
          onLogout={onLogout}
          setIsAuthenticated={setIsAuthenticated}
        />
      )}

      {/* Sidebar for Mobile */}
      {isMobile && (
        <div
          className={`fixed inset-0 z-50 transition-transform duration-300 ${
            sidebarVisible ? "translate-x-0" : "-translate-x-full"
          } flex`}
        >
          {/* Sidebar Drawer */}
          <div className="w-64 bg-white shadow-lg h-full">
            
            <Sidebar
          activeMenu={activeMenu}
          onMenuClick={handleMenuClick}
          isSidebarOpen={sidebarVisible}
          onLogout={onLogout}
          setIsAuthenticated={setIsAuthenticated}
          
        />
          </div>

          {/* Overlay */}
          <div
  className={`flex-1  bg-!opacity-20 !transition-opacity Qduration-300 ${
    sidebarVisible ? "block" : "hidden"
  }`}
  onClick={() => setSidebarVisible(false)}
></div>
        </div>
      )}

      {/* Main Content */}
      <main
        className={`transition-all duration-300 overflow-y-auto h-full flex-1 p-4 md:p-4 ${
          !isMobile && sidebarVisible ? "ml-0" : "ml-0"
        }`}
      >
        <Header
          className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm"
          handleSidebarToggle={toggleSidebar}
          onMenuClick={onMenuClick}
          onUserProfile={handleUserProfile}
          userData={userData}
        />
        {children}
      </main>
    </div>
  );
};

export default Layout;





