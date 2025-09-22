import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
const Layout = ({ children, activeMenu, onMenuClick, isSidebarOpen, handleSidebarToggle, handleUserProfile }) => {
  return (

 <div className="flex h-screen bg-gray-100 font-inter w-full">
       <Sidebar
        activeMenu={activeMenu}
        onMenuClick={onMenuClick}
        isSidebarOpen={isSidebarOpen}
       />
       <main className={`!p-8 transition-all duration-300 overflow-y-auto ${isSidebarOpen ? 'flex-1' : 'w-full'} md:flex-1 h-full`}>
        <Header 
        handleSidebarToggle={handleSidebarToggle }
        onMenuClick={onMenuClick}
        onUserProfile={handleUserProfile} 
          />
        {children}
      </main>
          </div>

    
  )
}

export default Layout
