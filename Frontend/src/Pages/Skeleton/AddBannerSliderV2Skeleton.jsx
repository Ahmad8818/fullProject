import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const SkeletonAddBannerSliderV2 = ({ items = 3 }) => {
  const skeletonArray = Array.from({ length: items });

  return (
    <div className="!pt-1 !pb-0 w-full">
      <Swiper
        slidesPerView={items}
        spaceBetween={10}
        modules={[Navigation, FreeMode]}
        navigation={false}
        className="mySwiper !overflow-visible"
        breakpoints={{
          250: { slidesPerView: 1.5, spaceBetween: 8 },
          320: { slidesPerView: 1.7, spaceBetween: 8 },
          420: { slidesPerView: 2,   spaceBetween: 8 },
          640: { slidesPerView: 2.2, spaceBetween: 10 },
          768: { slidesPerView: 2.3, spaceBetween: 12 },
          1024:{ slidesPerView: 2.5, spaceBetween: 14 },
          1280:{ slidesPerView: 3,   spaceBetween: 16 },
        }}
      >
        {skeletonArray.map((_, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-[180px] bg-gray-200 rounded-xl animate-pulse">
               <svg
  className="
    w-[20vw] h-[20vw]         
    sm:w-[10vw] sm:h-[10vw]   
    md:w-[6vw] md:h-[6vw]     
    lg:w-[4vw] lg:h-[4vw]     
    xl:w-[3vw] xl:h-[3vw]     
    text-gray-200 dark:text-gray-600
  "
  aria-hidden="true"
  xmlns="http://www.w3.org/2000/svg"
  fill="currentColor"
  viewBox="0 0 20 18"
>
  <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z"/>
</svg>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SkeletonAddBannerSliderV2;
