import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay } from 'swiper/modules';
import AddBannerSlider from './AddBannerSlider';
import BannerBox from './BannerBox';
// import   '../../assets/banner/'

 const images = import.meta.glob('../../assets/banner/*.{png,jpg,jpeg,svg}', { eager: true });

const imageArray = Object.values(images);
const AdsBannerSlider = (props) => {



  return (
<>  
    <AddBannerSlider items={4} />
    
    </>
  )
}

export default AdsBannerSlider