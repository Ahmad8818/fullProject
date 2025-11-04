import React, { useContext } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay,FreeMode } from 'swiper/modules';
import { useEffect } from 'react';
import { getData } from '../../../../my-app/src/utils/api';
import { useState } from 'react';
import { myContext } from '../../App';

const homeSlider = () => {
   const context = useContext(myContext)
   const [slideData,setSlideData] = useState([])
useEffect(()=>{
   getData("/api/slide/").then((res)=>{
      setSlideData(res?.data)
   })
},[])


  return (
    
     <div className="homeSlider !py-4  !border-none  ">
      <div className="container  shadow-md">
    
        <Swiper 
        spaceBetween={10} 
        modules={[Navigation,FreeMode,Autoplay]}
        freeMode={true}
        breakpoints={{
          300:{
            slidesPerView:1,
            spaceBetween:10,
          },
          500:{
            slidesPerView:1,
            spaceBetween:10,
          },
          750:{
            slidesPerView:1,
            spaceBetween:10,
          },
          900:{
            slidesPerView:1,
            spaceBetween:10,
          },
          1100:{
            slidesPerView:1,
            spaceBetween:10,
          },

        }}

        navigation={context?.windowWidth < 992 ? false : true}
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
          <div className="item rounded-sm lg:rounded-[20px] overflow-hidden   " key={ind}>
          <img src={slide?.images} alt={`images${ind}`} className='w-full max-h-[65vh] object-cover' />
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