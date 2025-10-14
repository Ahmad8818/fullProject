import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay } from 'swiper/modules';
import BannerBox from './BannerBox';
// import   '../../assets/banner/'
import './Banner.css'
import { getData } from '../../utils/api';
import { useState } from 'react';
import { useEffect } from 'react';
 const images = import.meta.glob('../../assets/banner/*.{png,jpg,jpeg,svg}', { eager: true });

const imageArray = Object.values(images);
const AddBannerSlider = (props) => {
const [getBanners , setBanners] = useState([])
const getBanner = async () => {
   const res = await  getData("/api/banner/").then((res)=>{
        setBanners(res?.data)
    })
}
useEffect(()=>{
    getBanner()
},[])

  return (
    <div className=' !m-2 !pt-1 !pb-0 w-full   '>
        <Swiper
            slidesPerView={props.items}
            spaceBetween={10}
            
            modules={[Navigation]}
            navigation={true}
            
          
            className="addBannerSlider !overflow-visible !border-none"
          >
   {
    getBanners?.length !==0 && getBanners?.map((item , ind)=>{
        return(
<SwiperSlide key={ind}>
    <BannerBox data={item} />   
    
</SwiperSlide>
        )

    })
   }


          </Swiper>
    </div>
  )
}

export default AddBannerSlider