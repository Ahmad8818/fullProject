import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay } from 'swiper/modules';
import BannerBox from './BannerBox';
// import   '../../assets/banner/'
import './Banner.css'
 const images = import.meta.glob('../../assets/banner/*.{png,jpg,jpeg,svg}', { eager: true });

const imageArray = Object.values(images);
const AddBannerSlider = (props) => {



  return (
    <div className='!pt-1 !pb-0 w-full '>
        <Swiper
            slidesPerView={props.items}
            spaceBetween={10}
            
            modules={[Navigation]}
            navigation={true}
            
          
            className="addBannerSlider !overflow-visible !border-none"
          >
<SwiperSlide>
    <BannerBox img={imageArray[1].default} />   
</SwiperSlide>
<SwiperSlide>
    <BannerBox img={imageArray[2].default} />   
</SwiperSlide>
<SwiperSlide>
    <BannerBox img={imageArray[3].default} />   
</SwiperSlide>
<SwiperSlide>
    <BannerBox img={imageArray[4].default} />   
</SwiperSlide>
<SwiperSlide>
    <BannerBox img={imageArray[5].default} />   
</SwiperSlide>
<SwiperSlide>
    <BannerBox img={imageArray[0].default} />   
</SwiperSlide>

          </Swiper>
    </div>
  )
}

export default AddBannerSlider