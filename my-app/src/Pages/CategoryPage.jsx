import React, { useState } from 'react'
import CategorySection from '../Components/CategorySection'
import AddCategoryPage from './AddCategoryPage'
import { useNavigate } from 'react-router-dom'
// import AddCategoryPage from '../Components/AddCategoryPage'

const CategoryPage = () => {
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <>
      {showAddForm ? (
        <AddCategoryPage onBackClick={() => setShowAddForm(false)} />
      ) : (
        <CategorySection 
        onAddCategoryClick={() => setShowAddForm(true)}  
        
        />
      )}
    </>
  )
}

export default CategoryPage
