import React, { useContext } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, FreeMode } from "swiper/modules";
import { myContext } from "../../App";

const BlogSliderSkeleton = (props) => {
  const context = useContext(myContext);

  return (
    <div className="blogSlider !border-none">
      <h2 className="text-[22px] font-[600] !mb-4 text-[#000000d0]">
        From the Blog
      </h2>

      <Swiper
        slidesPerView={props.items}
        spaceBetween={30}
        modules={[Navigation, FreeMode]}
        freeMode={true}
        breakpoints={{
          300: { slidesPerView: 1, spaceBetween: 10 },
          500: { slidesPerView: 1, spaceBetween: 10 },
          750: { slidesPerView: 2, spaceBetween: 10 },
          900: { slidesPerView: 3, spaceBetween: 10 },
          1100: { slidesPerView: 4, spaceBetween: 10 },
        }}
        navigation={context?.windowWidth < 992 ? false : true}
        className="blogSlider !border-none"
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <SwiperSlide key={i}>
            <div className="w-full bg-white shadow rounded-xl overflow-hidden animate-pulse">

              {/* Image skeleton */}
              <div className="w-full flex items-center justify-center h-[180px] bg-gray-300">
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

              <div className="!p-4 !space-y-3">

                {/* Title skeleton */}
                <div className="h-[18px] bg-gray-300 rounded-md w-[80%]"></div>

                {/* Short description skeleton */}
                <div className="h-[14px] bg-gray-300 rounded-md w-[95%]"></div>
                <div className="h-[14px] bg-gray-300 rounded-md w-[70%]"></div>

                {/* Read more skeleton */}
                <div className="!mt-4 h-[14px] bg-gray-300 rounded-md w-[40%]"></div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BlogSliderSkeleton;
