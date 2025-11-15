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
                                absolute -top-8 md:-top-9 lg:-top-12 flex items-center justify-center
                                rounded-full overflow-hidden shadow-md bg-gray-300">
              <svg
  className="
    w-[20vw] h-[20vw]        /* Base size relative to viewport */
    sm:w-[10vw] sm:h-[10vw]  /* Small screens */
    md:w-[6vw] md:h-[6vw]    /* Medium screens */
    lg:w-[4vw] lg:h-[4vw]    /* Large screens */
    xl:w-[3vw] xl:h-[3vw]    /* Extra large screens */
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
