import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import EditCategoryPage from "../Pages/EditCategoryPage ";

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
return (
<div className="flex h-screen bg-gray-100 font-inter w-full overflow-hidden">
{/* Sidebar */}
<Sidebar
activeMenu={activeMenu}
onMenuClick={onMenuClick}
isSidebarOpen={isSidebarOpen}
onLogout={onLogout}
setIsAuthenticated={setIsAuthenticated}
/>


{/* Main content */}
<main
className={`transition-all duration-300 overflow-y-auto h-full flex-1 p-4 md:p-4`}
>
<Header
className="sticky top-0 left-80 right-10 z-50  bg-white shadow-sm"
handleSidebarToggle={handleSidebarToggle}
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

