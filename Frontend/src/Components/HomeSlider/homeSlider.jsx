import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay } from 'swiper/modules';
import { useEffect } from 'react';
import { getData } from '../../../../my-app/src/utils/api';
import { useState } from 'react';

const homeSlider = () => {
   const [slideData,setSlideData] = useState([])
useEffect(()=>{
   getData("/api/slide/").then((res)=>{
      setSlideData(res?.data)
   })
},[])


  return (
    
     <div className="homeSlider !py-4 ">
      <div className="container">
        <Swiper spaceBetween={10} navigation={true} modules={[Navigation ,Autoplay]}
        autoplay={{
            delay: 2000, 
            disableOnInteraction: false, 
             pauseOnMouseEnter: true,
           
          }}
          speed={800}
          loop={true} 
        className="mainSlider mySwiper  ">
         {
            slideData.length !== 0 && slideData.map((slide, ind)=>{
               return(
                 <SwiperSlide>
          <div className="item rounded-[20px] overflow-hidden   " key={ind}>
          <img src={slide?.images} alt={`images${ind}`} className='w-full' />
           </div>
        </SwiperSlide> 
               )
            }) 
         }
        
        
      </Swiper>
      </div>
     </div>
    
  )
}

export default homeSlider