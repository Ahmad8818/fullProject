import React from 'react'
import ProductHeader from './ProductHeader'
import ProductSlider from './ProductSlider'

const index = () => {
  return (
    <>
<ProductHeader/>
<ProductSlider items={6} />

    </>
  )
}

export default index