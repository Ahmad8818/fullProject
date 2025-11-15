import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const AddBannerSliderV2Skeleton = ({ items = 4 }) => {
  return (
    <section
      className="
        w-full
        max-w-[1400px] mx-auto
        px-2 sm:px-4 md:px-6 lg:px-10
        mt-2 sm:mt-4 md:mt-6
      "
    >
      <Swiper
        slidesPerView={items}
        spaceBetween={20}
        breakpoints={{
          300: { slidesPerView: 1, spaceBetween: 10 },
          500: { slidesPerView: 1, spaceBetween: 10 },
          750: { slidesPerView: 2, spaceBetween: 12 },
          900: { slidesPerView: 3, spaceBetween: 15 },
          1100: { slidesPerView: 4, spaceBetween: 20 },
        }}
        className="addBannerSliderSkeleton w-full"
      >
        {Array.from({ length: items }).map((_, i) => (
          <SwiperSlide key={i}>
            <div className="w-full h-[150px] sm:h-[180px] md:h-[200px] lg:h-[220px] bg-gray-300 animate-pulse rounded-xl"></div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default AddBannerSliderV2Skeleton;
