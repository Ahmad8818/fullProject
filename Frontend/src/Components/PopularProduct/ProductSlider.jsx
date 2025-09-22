import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import ProductItems from './ProductItems';
import './PopularProduct.css'


const ProductSlider = (props) => {

  
  return (
    <>
<div className="productSlider !py-3 ">
<Swiper
        slidesPerView={props.items}
        spaceBetween={10}
        
        modules={[Navigation]}
        navigation={true}
        className="mySwiper !overflow-visible"
      >
        <SwiperSlide>
            <ProductItems  />
        </SwiperSlide>
       <SwiperSlide>
            <ProductItems  />
        </SwiperSlide>
        <SwiperSlide>
            <ProductItems  />
        </SwiperSlide>
        <SwiperSlide>
            <ProductItems  />
        </SwiperSlide>
        <SwiperSlide>
            <ProductItems  />
        </SwiperSlide>
        
        <SwiperSlide>
            <ProductItems  />
        </SwiperSlide>
        <SwiperSlide>
            <ProductItems  />
        </SwiperSlide>
        <SwiperSlide>
            <ProductItems  />
        </SwiperSlide>
      </Swiper>

</div>
    </>
  )
}

export default ProductSlider