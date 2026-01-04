import React, { useContext, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { FreeMode, Navigation } from 'swiper/modules';
import ProductItems from './ProductItems';
import './PopularProduct.css'
import { myContext } from '../../App';

const ProductSlider = (props) => {
const context = useContext(myContext)
  return (
    <>
<div className="productSlider !py-3 ">
<Swiper
        slidesPerView={props.items}
        spaceBetween={10}
        modules={[Navigation,FreeMode]}
        navigation={context?.windowWidth < 992 ? false : true}
        className="mySwiper !overflow-visible"
       breakpoints={{
        250: {  // Mobile (sm)
      slidesPerView: 1.7,
      spaceBetween: 8,
    },
    320: {  // Mobile (sm)
      slidesPerView: 2,
      spaceBetween: 8,
    },
    420: {  
      slidesPerView: 2.5,
      spaceBetween: 8,
    },
    640: {  // Small devices (md)
      slidesPerView: 3.5,
      spaceBetween: 10,
    },
    768: {  // Tablets (lg)
      slidesPerView: 3.7,
      spaceBetween: 12,
    },
    1024: { // Laptop (xl)
      slidesPerView: 4.2,
      spaceBetween: 14,
    },
    1280: { // Desktop (2xl)
      slidesPerView: 4.8,
      spaceBetween: 16,
    },
  }}
      >
        {
            props?.data?.map((item,ind)=>{
                return(
               <SwiperSlide key={ind} >
                     <ProductItems item={item}   />
              </SwiperSlide>
                )
          
            })
        }
        
      </Swiper>

</div>
    </>
  )
}

export default ProductSlider