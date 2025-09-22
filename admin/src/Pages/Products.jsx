import React from 'react'
import ProductsSection from '../Components/ProductsSection'
import OrdersSection from '../Components/OrdersSection'

const Products = ({ onAddProductClick }) => {
  return (
    <>
     <ProductsSection onAddProductClick={onAddProductClick} />

    </>
  )
}

export default Products

