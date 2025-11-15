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



//   return (
// <>  
//     <AddBannerSlider items={4} />
    
//     </>
//   )
return (


    <section
      className="
        w-full
        max-w-[1400px] mx-auto
        px-2 sm:px-4 md:px-6 lg:px-10
        mt-2 sm:mt-4 md:mt-6
      "
    >
      {/* Responsive Banner Slider */}
      <AddBannerSlider items={4} />
    </section>
  );
}

export default AdsBannerSlider