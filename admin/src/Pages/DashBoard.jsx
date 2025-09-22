

import React from 'react'
import WelcomeSection from '../Components/Welcome'
import StatisticsCards from '../Components/StatisticsCards'
import OrdersSection from '../Components/OrdersSection'
import ProductsSection from '../Components/ProductsSection'
const DashBoard = ({ onAddProductClick }) => {
  return (
    <>
    
       <WelcomeSection onAddProductClick={onAddProductClick} />
      <StatisticsCards />
      <ProductsSection/>
      <OrdersSection/>
   

    </>
  )
}

export default DashBoard