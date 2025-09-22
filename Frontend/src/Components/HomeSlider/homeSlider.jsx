import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay } from 'swiper/modules';

const homeSlider = () => {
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
        <SwiperSlide>
          <div className="item rounded-[20px] overflow-hidden  ">
          <img src="https://serviceapi.spicezgold.com/download/1748955883517_NewProject(6).jpg" alt="img1" className='w-full' />
           </div>
        </SwiperSlide>
        
         <SwiperSlide>
            <div className="item rounded-[20px] overflow-hidden  ">
          <img src="https://serviceapi.spicezgold.com/download/1748955932914_NewProject(1).jpg" alt="img1" className='w-full' />
           </div>
         
        </SwiperSlide>
         <SwiperSlide>
 <div className="item rounded-[20px] overflow-hidden  ">
          <img src="https://serviceapi.spicezgold.com/download/1748955908049_NewProject(13).jpg" alt="img1" className='w-full' />
           </div>
         
        </SwiperSlide>
         <SwiperSlide>
 <div className="item rounded-[20px] overflow-hidden  ">
          <img src="https://serviceapi.spicezgold.com/download/1748955943280_1723967638078_slideBanner1.6bbeed1a0c8ffb494f7c.jpg" alt="img1" className='w-full' />
           </div>
         
        </SwiperSlide>
        
      </Swiper>
      </div>
     </div>
    
  )
}

export default homeSlider