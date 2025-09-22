import React from 'react'
import CategorySection from '../Components/CategorySection'

const CategoryPage = ({ onAddCategoryClick }) => {
  return (
    <>
    <CategorySection  onAddCategoryClick={onAddCategoryClick}/>
     {/* <CategoryListSection onAddCategoryClick={onAddCategoryClick} /> */}
    </>
  )
}

export default CategoryPage