import React, { useContext } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay ,FreeMode} from 'swiper/modules';
import './Banner.css'
import BannerBoxV2 from './BannerBoxV2';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { getData } from '../../utils/api';
import { myContext } from '../../App';
import AddBannerSliderV2Skeleton from '../../Pages/Skeleton/AddBannerSliderSkeleton';
 const images = import.meta.glob('../../assets/bannerV2/*.{png,jpg,jpeg,svg}', { eager: true });
const imageArray = Object.values(images);
const AddBannerSlider = (props ) => {
const context = useContext(myContext)
const [isLoading, setIsLoading] = useState(true);  

const [getBanners , setBanners] = useState([])
const getBanner = async () => {
  setIsLoading(true)
   const res = await  getData("/api/bannerV1/")
   .then((res)=>{setBanners(res?.data)})
   .finally(() => setIsLoading(false));  

}
useEffect(()=>{
    getBanner()
},[])

  return (
    <>
    {isLoading ? (
  <AddBannerSliderV2Skeleton items={3} />
) : (
   <div className='!pt-1 !pb-0 w-full  '>
        <Swiper
            slidesPerView={props.items}
            spaceBetween={10}
            
             modules={[Navigation,FreeMode]}
        navigation={context?.windowWidth < 992 ? false : true}
        className="mySwiper !overflow-visible"
       breakpoints={{
        250: {  // Mobile (sm)
      slidesPerView: 1.5,
      spaceBetween: 8,
    },
    320: {  // Mobile (sm)
      slidesPerView: 1.7,
      spaceBetween: 8,
    },
    420: {  
      slidesPerView: 2,
      spaceBetween: 8,
    },
    640: {  // Small devices (md)
      slidesPerView: 2.2,
      spaceBetween: 10,
    },
    768: {  // Tablets (lg)
      slidesPerView: 2.3,
      spaceBetween: 12,
    },
    1024: { // Laptop (xl)
      slidesPerView: 2.5,
      spaceBetween: 14,
    },
    1280: { // Desktop (2xl)
      slidesPerView: 3,
      spaceBetween: 16,
    },
  }}
          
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
)}
    </>
   
  )
}

export default AddBannerSlider