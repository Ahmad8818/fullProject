import React from 'react'
import ProductsSection from '../Components/ProductsSection'

const Products = ({ onAddProductClick }) => {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Products</h2>
      <ProductsSection onAddProductClick={onAddProductClick} />
    </section>
  )
}

export default Products
