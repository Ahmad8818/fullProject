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
              <div className="w-full h-[180px] bg-gray-300"></div>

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
