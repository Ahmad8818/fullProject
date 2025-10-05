import React from 'react'
import { Swiper, SwiperSlide,  } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// import required modules
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';
import  Button  from '@mui/material/Button';
import { useEffect } from 'react';
import { getData } from '../../utils/api';
import { useState } from 'react';
const HomeSliderV2 = () => {
  const [productData,setProductData] = useState([])
useEffect(()=>{
  getData("/api/product/getAllProduct").then((res)=>{
  console.log("sliderData", productData)

    setProductData(res?.products)

  })
},[])


    return (
    <>
    <Swiper
         autoplay={{
            delay: 2000, 
            disableOnInteraction: false, 
             pauseOnMouseEnter: true,
           
          }}
          speed={800}
          loop={true} 
        spaceBetween={30}
        effect={'fade'}
        navigation={true}
        pagination={{
          clickable: true,
        }}
       
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        className="homeSliderV2 homeCatSlider border-none "
      >
        

        {productData
          ?.filter((item) => item.isFeaturedBanner === true) 
          
          .map((item, ind) => (
            <SwiperSlide key={ind}>
              <div className="item w-full rounded-md overflow-hidden !border-none relative ">
                <img
                  src={item?.bannerImages?.[0] || "/fallback.jpg"}
                  alt={item?.bannerTitle || "banner"}
                  className='h-[73vh]'
                />

                <div className="info absolute top-0  opacity-0 -right-[100%] w-[50%] h-[100%] z-50 !p-8 flex items-center
                  flex-col justify-center text-[#000000c7] transition-all duration-700 ">
                  <h4
                    className="w-full text-[18px] font-[500] text-left !mb-3 transition-all 
                    relative -right-[100%] opacity-0 "
                  >
                    {item?.bannerTitle}
                  </h4>
                  <h2
                    className="w-full text-[35px] font-[700] relative -right-[100%] opacity-0 "
                  >
                    {item.name?.substr(0,50) }
                  </h2>
                  <h3
                    className="flex items-center gap-3 text-[19px] font-[500] w-full 
                    text-left !mt-3 !mb-3 relative -right-[100%] opacity-0 "
                  >
                    Starting at Only{" "}
                    <span className="text-[#ff5252] text-[30px] font-[800] ">
                      {item?.price}
                    </span>
                  </h3>
                  <div className="w-full relative -right-[100%] opacity-0 btn_ ">
                    <Button className="btn-org">Shop Now</Button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
               
      </Swiper>
    
    </>
  )
}

export default HomeSliderV2

