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
const HomeSliderV2 = () => {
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
        
          <SwiperSlide>
            <div className="item w-full rounded-md overflow-hidden !border-none relative ">
            <img src="https://serviceapi.spicezgold.com/download/1742439896581_1737036773579_sample-1.jpg" />

            <div className="info absolute top-0  opacity-0 -right-[100%] w-[50%] h-[100%] z-50 !p-8 flex items-center
             flex-col justify-center text-[#000000c7] transition-all duration-700 ">
              <h4 className=' w-full text-[18px] font-[500] text-left !mb-3 transition-all 
              relative -right-[100%] opacity-0 '>Big saving day sale</h4>
              <h2 className=' w-full text-[35px] font-[700] relative -right-[100%] opacity-0 '>
                Buy New Women Trend 
                Black Cotton Blend Top  <br />
                 Top For Women   <br />
                Women Top
                 </h2>
                 <h3 className=' flex items-center-safe gap-3 text-[19px] font-[500] w-full 
                 text-left !mt-3 !mb-3 relative -right-[100%] opacity-0 '>
                Starting at Only <span className='text-[#ff5252] text-[30px] font-[800] '>$59.00</span>
                 </h3>
                 <div className="w-full relative -right-[100%] opacity-0 btn_ ">
                    <Button className=' btn-org  '>Shop Now</Button>
                 </div>
            </div>
             </div>
          </SwiperSlide>   
        
        
         <SwiperSlide>
            <div className="item w-full !rounded-md overflow-hidden !border-none relative">
           <img src="https://serviceapi.spicezgold.com/download/1742441193376_1737037654953_New_Project_45.jpg" />
            <div  className="info absolute top-0  opacity-0 -right-[100%] w-[50%] h-[100%] z-50 !p-8 flex items-center
             flex-col justify-center text-[#000000c7] transition-all duration-700 ">
              <h4 className=' w-full text-[18px] font-[500] text-left !mb-3  relative -right-[100%] opacity-0 btn_ '>Big saving day sale</h4>
              <h2 className=' w-full text-[35px] font-[700]  relative -right-[100%] opacity-0  '>
                Apple iphone 13 128GB, Pink
                
                 </h2>
                 <h3 className=' flex items-center-safe gap-3 text-[19px] font-[500] w-full 
                 text-left !mt-3 !mb-3  relative -right-[100%] opacity-0  '>
                Starting at Only <span className='text-[#ff5252] text-[30px] font-[800] '>$1119.00</span>
                 </h3>
                 <div className="w-full  relative -right-[100%] opacity-0 btn_">
                    <Button className=' btn-org '>Shop Now</Button>
                 </div>
            </div>
            </div>
        </SwiperSlide>
        
       
      </Swiper>
    
    </>
  )
}

export default HomeSliderV2