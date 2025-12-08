import React, { useContext } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation ,Autoplay ,FreeMode} from 'swiper/modules';
import BannerBox from './BannerBox';
// import   '../../assets/banner/'
import './Banner.css'
import { getData } from '../../utils/api';
import { useState } from 'react';
import { useEffect } from 'react';
import { myContext } from '../../App';
import AddBannerSliderSkeleton from '../../Pages/Skeleton/AddBannerSliderSkeleton';
 const images = import.meta.glob('../../assets/banner/*.{png,jpg,jpeg,svg}', { eager: true });
const imageArray = Object.values(images);
const AddBannerSlider = (props) => {
const [getBanners , setBanners] = useState([])
const [isLoading, setIsLoading] = useState(true);  
//todo:test
const getBanner = async () => {
  setIsLoading(true);

  try {
    const res = await getData("/api/banner/");
    setBanners(res?.data || []);
  } catch (error) {
    console.error("Error fetching banners:", error);
    alertBox("error", "Failed to fetch banners");
  } finally {
    setIsLoading(false);
  }
};

// const getBanner = async () => {
//   setIsLoading(true)
//    const res = await  getData("/api/banner/")
//    .then((res)=>{setBanners(res?.data)})
//    .finally(() => setIsLoading(false));  

// }
useEffect(()=>{
    getBanner()
},[])
const context = useContext(myContext)

  return (
    <>
      {isLoading ? (
  <AddBannerSliderSkeleton items={4} />
) : (
  <div className=' !m-2 !pt-1 !pb-0 w-full   '>
        <Swiper
            slidesPerView={props.items}
            spaceBetween={10}
            
             modules={[Navigation,FreeMode]}
            navigation={context?.windowWidth < 992 ? false : true}
              freeMode={true}
        breakpoints={{
          300:{
            slidesPerView:1,
            spaceBetween:10,
          },
          500:{
            slidesPerView:2,
            spaceBetween:10,
          },
          900:{
            slidesPerView:3,
            spaceBetween:10,
          },
          1100:{
            slidesPerView:4,
            spaceBetween:10,
          },

        }}

          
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
)}
    </>
    
  )


}

export default AddBannerSlider