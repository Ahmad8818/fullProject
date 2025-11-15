import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const AddBannerSliderSkeleton = ({ items = 4 }) => {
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
            <div className="w-full flex items-center justify-center h-[150px] sm:h-[180px] md:h-[200px] lg:h-[220px] bg-gray-300 animate-pulse rounded-xl">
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
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default AddBannerSliderSkeleton;
