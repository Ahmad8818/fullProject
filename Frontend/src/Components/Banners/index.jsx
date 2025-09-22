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
    {/* <BannerBox/> */}
    {/* <div className='py-5 w-full'>
        <Swiper
            slidesPerView={props.items}
            spaceBetween={10}
            
            modules={[Navigation]}
            navigation={true}
            className="mySwiper !overflow-visible"
          >
<SwiperSlide>
    <div className="box bannerBox">
        <img src={imageArray[0].default} alt="404" srcset="" />
    </div>
</SwiperSlide>

          </Swiper>
    </div> */}
    </>
  )
}

export default AdsBannerSlider