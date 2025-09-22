import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay } from 'swiper/modules';
import './Banner.css'
import BannerBoxV2 from './BannerBoxV2';
import { Link } from 'react-router-dom';
 const images = import.meta.glob('../../assets/bannerV2/*.{png,jpg,jpeg,svg}', { eager: true });

const imageArray = Object.values(images);
const AddBannerSlider = (props) => {



  return (
    <div className='!pt-1 !pb-0 w-full  '>
        <Swiper
            slidesPerView={props.items}
            spaceBetween={10}
            
            modules={[Navigation]}
            navigation={true}
            
          
            className="addBannerSlider !overflow-visible !border-none   "
          >
<SwiperSlide>
    <BannerBoxV2 info='right'  img={imageArray[0].default} link={"/"} />  
     
</SwiperSlide>
<SwiperSlide>
    <BannerBoxV2 info='right' img={imageArray[2].default} link={"/"} /> 

    
</SwiperSlide>
<SwiperSlide>
    <BannerBoxV2 info='left' img={imageArray[3].default} link={"/"} />   

    
</SwiperSlide>
<SwiperSlide>
    <BannerBoxV2 info='left' img={imageArray[1].default} link={"/"} />   
    
</SwiperSlide>


          </Swiper>
    </div>
  )
}

export default AddBannerSlider