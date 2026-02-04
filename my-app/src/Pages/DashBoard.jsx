import React, { Suspense } from 'react'
import WelcomeSection from '../Components/Welcome'
import StatisticsCards from '../Components/StatisticsCard'
import UserSalesChart from '../Components/UserSalesChart'
import { useNavigate } from 'react-router-dom'
import { AddButton, AddButton2, GoBackButton } from '../utils/CustomButton'

// Lazy load heavy sections
const OrdersSection = React.lazy(() => import('../Components/OrderSection'))
const ProductsSection = React.lazy(() => import('../Components/ProductsSection'))
const DashBoard = ({ onAddProductClick }) => {
const navigate =  useNavigate()


  return (
    <div className="space-y-8 !mb-23"> {/* adds spacing between sections */}
      {/* Welcome / Hero Section */}
      <WelcomeSection onAddProductClick={onAddProductClick} />

      {/* Quick Stats */}
      <StatisticsCards />
 
      {/* Products + Orders (Lazy loaded for performance) */}
      <Suspense fallback={<p className="text-center text-gray-500">Loading dashboard...</p>}>
        <ProductsSection />
        <OrdersSection />
        <UserSalesChart />
        {/* <Test/> */}
      </Suspense>
    </div>
  )
}

export default DashBoard
