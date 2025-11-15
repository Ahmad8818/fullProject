import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const HomeCatSliderSkeleton = () => {
  return (

      <div className="container !mx-auto !overflow-visible">
        <Swiper
          slidesPerView={8}
          spaceBetween={10}
          breakpoints={{
            300: { slidesPerView: 3 },
            500: { slidesPerView: 4.8 },
            750: { slidesPerView: 4 },
            900: { slidesPerView: 5.2 },
            1100: { slidesPerView: 7 },
          }}
          className="mySwiper !overflow-visible"
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <SwiperSlide key={idx}>
              <div className="w-[90px] sm:!w-[110px] md:!w-[140px] lg:w-[160px] 
                              h-[100px] sm:h-[140px] md:h-[160px] lg:h-[180px]
                              relative bg-white shadow-md rounded-2xl !pt-13 lg:!pt-20 !pb-6 !px-4 
                              flex flex-col items-center animate-pulse mx-auto">

                {/* Circle Image Skeleton */}
                <div className="w-[70px] sm:w-[90px] md:w-[110px] lg:w-[130px] 
                                h-[70px] sm:h-[100px] md:h-[110px] lg:h-[130px]
                                absolute -top-8 md:-top-9 lg:-top-12 
                                rounded-full overflow-hidden shadow-md bg-gray-300">
                </div>

                {/* Title Skeleton */}
                <div className="!mt-2 sm:!mt-3 md:!mt-4 lg:!mt-5 
                                w-[60%] h-[14px] bg-gray-300 rounded-md">
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
  );
};

export default HomeCatSliderSkeleton;
