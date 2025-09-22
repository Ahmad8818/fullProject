import React, { useState } from 'react'
import AddSubCategoryPage from '../Components/SubCategory/AddSubCategoryPage'
import SubCategoryShow from './SubCategoryShow'
// import AddCategoryPage from '../Components/AddCategoryPage'

const SubCategoryPage = () => {
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <>
      {showAddForm ? (
        <AddSubCategoryPage onBackClick={() => setShowAddForm(false)} />
      ) : (
        <SubCategoryShow
        onAddSubCategoryClick={() => setShowAddForm(true)}  
        
        />
      )}
    </>
  )
}

export default SubCategoryPage
