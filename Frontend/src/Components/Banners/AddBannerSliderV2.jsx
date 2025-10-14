import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay } from 'swiper/modules';
import './Banner.css'
import BannerBoxV2 from './BannerBoxV2';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { getData } from '../../utils/api';
 const images = import.meta.glob('../../assets/bannerV2/*.{png,jpg,jpeg,svg}', { eager: true });

const imageArray = Object.values(images);
const AddBannerSlider = (props ) => {

const [getBanners , setBanners] = useState([])
const getBanner = async () => {
   const res = await  getData("/api/bannerV1/").then((res)=>{
        setBanners(res?.data)
    })
}
useEffect(()=>{
    getBanner()
},[])

  return (
    <div className='!pt-1 !pb-0 w-full  '>
        <Swiper
            slidesPerView={props.items}
            spaceBetween={10}
            
            modules={[Navigation]}
            navigation={true}
            
          
            className="addBannerSlider !overflow-visible !border-none   "
          >
{
  getBanners.map((item, ind)=>{
    return(
      <SwiperSlide key={ind}>
    <BannerBoxV2 data={item} link={"/"} /> 

    
</SwiperSlide>


    )
  })
}








          </Swiper>
    </div>
  )
}

export default AddBannerSlider