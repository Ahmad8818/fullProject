import React, { useContext } from 'react'
import { Swiper, SwiperSlide,  } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// import required modules
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';
import  Button  from '@mui/material/Button';
import { useEffect } from 'react';
import { getData } from '../../utils/api';
import { useState } from 'react';
import {myContext} from '../../App.jsx'
const HomeSliderV2 = () => {
  const context = useContext(myContext)
  const [productData,setProductData] = useState([])
  //todo:test
  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await getData("/api/product/getAllProduct");
      setProductData(res?.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      alertBox("error", "Failed to fetch products");
    }
  };

  fetchProducts();
}, []);

// useEffect(()=>{
//   getData("/api/product/getAllProduct").then((res)=>{

//     setProductData(res?.products)

//   })
// },[])


 useEffect(() => {
    const swiperContainers = document.querySelectorAll(".homeSliderV2");

    swiperContainers.forEach((swiperEl) => {
      const swiperInstance = swiperEl.swiper;

      // Animate info when slide changes
      swiperInstance.on("slideChange", () => {
        const slides = swiperEl.querySelectorAll(".swiper-slide");
        slides.forEach((slide) =>
          slide.querySelector(".info")?.classList.remove("show")
        );
        const active = swiperEl.querySelector(".swiper-slide-active .info");
        active?.classList.add("show");
      });

      // Pause autoplay on touch (for mobile)
      swiperEl.addEventListener("touchstart", () => {
        swiperInstance.autoplay?.stop();
      });

      swiperEl.addEventListener("touchend", () => {
        swiperInstance?.autoplay?.start();
      });
    });
  }, []);


   



// return (
//     <>
//       <Swiper
//         autoplay={{
//           delay: 2000,
//           disableOnInteraction: false,
//           pauseOnMouseEnter: true,
//         }}
//         speed={800}
//         loop={true}
//         spaceBetween={30}
//         effect="fade"
//         navigation={true}
//         pagination={{ clickable: true }}
//         modules={[EffectFade, Navigation, Pagination, Autoplay]}
//         className="homeSliderV2 homeCatSlider border-none"
//       >
//         {productData
//           ?.filter((item) => item.isFeaturedBanner)
//           .map((item, ind) => (
//             <SwiperSlide key={ind}>
//               <div className="item relative w-full rounded-md overflow-hidden border-none">
//                 {/* Banner Image */}
//                 <img
//                   src={item?.bannerImages?.[0] || "/fallback.jpg"}
//                   alt={item?.bannerTitle || "banner"}
//                   className="w-full object-cover h-[30vh] sm:h-[45vh] md:h-[60vh] lg:h-[73vh]"
//                 />

//                 {/* Info Section */}
//                 <div className="info absolute top-0 w-[50%] sm:w-[50%] md:w-[50%] lg:w-[50%] h-full z-50 
//                   !p-5 sm:!p-4 md:!p-10 lg:!p-14 flex flex-col justify-center text-[#000000c7]">
//                   <h4 className="text-[10px] sm:text-sm md:text-lg lg:!text-xl font-medium !mb-2 sm:!mb-2">
//                     {item?.bannerTitle}
//                   </h4>

//                   <h2 className="text-[14px] sm:text-2xl md:text-4xl lg:!text-5xl font-bold !mb-1">
//                     {item?.name?.substring(0, 50)}
//                   </h2>

//                   <h3 className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-base md:text-xl lg:!ext-2xl font-medium !mb-3">
//                     Starting at Only{" "}
//                     <span className="text-[#ff5252] text-[12px] sm:text-lg md:text-2xl lg:text-3xl font-extrabold">
//                       {item?.price}
//                     </span>
//                   </h3>

//                   <div className="btn_">
//                     <Button className="btn-org">Shop Now</Button>
//                   </div>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//       </Swiper>
//     </>
//   );




 return (
    <Swiper
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true, 
      }}
      speed={800}
      loop={true}
      spaceBetween={30}
      effect="fade"
      navigation={context?.windowWidth < 992 ? false : true}
      pagination={{ clickable: true }}
      modules={[EffectFade, Navigation, Pagination, Autoplay]}
      className="homeSliderV2 homeCatSlider border-none"
      
    >
      {productData
        ?.filter((item) => item.isFeaturedBanner)
        .map((item, ind) => (
          <SwiperSlide key={ind}>
            <div className="item relative w-full rounded-md overflow-hidden border-none group">
              {/* Banner Image */}
              <img
                src={item?.bannerImages?.[0] || "/fallback.jpg"}
                alt={item?.bannerTitle || "banner"}
                className="w-full object-cover h-[40vh] sm:h-[45vh] md:h-[60vh] lg:h-[73vh] transition-transform duration-700 group-hover:scale-105"
              />

              {/* Info Section */}
              <div className="info absolute top-0 w-[50%] sm:w-[50%] md:w-[50%] lg:w-[50%] h-full z-50 
                !p-2 sm:!p-6 md:!p-10 lg:!p-14 flex flex-col justify-center text-[#000000c7]">
                <h4 className='text-[9px] lg:text-[28px]'>{item?.bannerTitle}</h4>

                <h2 className='text-[12px] lg:text-[35px]'>{item?.name?.substring(0, 50)}</h2>

                <h3 className='text-[11px] lg:text-[30px]'>
                  Starting at Only{" "}
                  <span className="text-[#ff5252] font-extrabold">
                    {item?.price}
                  </span>
                </h3>

                <div className="btn_">
                  <Button
                     className="
                       !bg-[#ff5252] !text-white font-medium 
                       text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px]
                       !py-[5px] sm:!py-[6px] md:!py-[8px] 
                       !px-[10px] sm:!px-[12px] md:!px-[15px] lg:!px-[18px]
                       !mt-[4px] sm:!mt-[10px]
                       rounded-md shadow-md
                       hover:!bg-[rgba(0,0,0,0.87)] 
                       transition-all duration-300 ease-in-out
                     "
                    >
                      <span className='text-[10px] md:text-[10px] lg:text-[20px]'>Shop Now </span>
                  </Button>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
    </Swiper>
  );
}

export default HomeSliderV2

