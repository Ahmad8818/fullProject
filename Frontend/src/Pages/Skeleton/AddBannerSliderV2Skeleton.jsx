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
            <div className="w-full h-[180px] bg-gray-200 rounded-xl animate-pulse"></div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SkeletonAddBannerSliderV2;
