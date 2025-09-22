import React from 'react'
import PeopleIcon from '@mui/icons-material/People';
import CategoryIcon from '@mui/icons-material/Category';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const StatisticsCards = () => {
  return (
    
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 !gap-6 !mb-8">
      {[
        { title: 'Total Users', value: '2415', color: 'bg-green-500', icon: <PeopleIcon sx={{ fontSize: 40, opacity: 0.7 }} /> },
        { title: 'Total Orders', value: '604', color: 'bg-blue-500', icon: <LocalShippingIcon sx={{ fontSize: 40, opacity: 0.7 }} /> },
        { title: 'Total Products', value: '50', color: 'bg-indigo-500', icon: <ShoppingCartIcon sx={{ fontSize: 40, opacity: 0.7 }} /> },
        { title: 'Total Category', value: '8', color: 'bg-red-500', icon: <CategoryIcon sx={{ fontSize: 40, opacity: 0.7 }} /> },
      ].map((card) => (
        <div key={card.title} className={`${card.color} text-white !p-6 rounded-lg shadow-md flex items-center justify-between`}>
          <div>
            <h4 className="text-sm font-semibold opacity-80">{card.title}</h4>
            <p className="text-4xl font-bold !mt-1">{card.value}</p>
          </div>
          <div className="flex items-center !space-x-2">
            {card.icon}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 opacity-70"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M18 14v6m-3-3h6" />
            </svg>
          </div>
        </div>
      ))}
    </section>
  )
}

export default StatisticsCards



