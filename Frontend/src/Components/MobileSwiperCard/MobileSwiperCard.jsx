// import React, { useEffect ,useState} from 'react'
// import { motion } from "framer-motion";
// import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
// import { Autoplay, EffectCards, Navigation, Pagination } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css/effect-cards";
// import "swiper/css/pagination";
// import "swiper/css/navigation";
// import "swiper/css";
// import { cn } from "@/lib/utils";
// import { getData } from '../../utils/api';
// const MobileSwiperCard = () => {
//   // const [images, setImages] = useState([]);
 
//   const images = [
//     {
//       src: "/images/x.com/13.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/32.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/20.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/21.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/19.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/1.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/2.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/3.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/4.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/5.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//     {
//       src: "/images/x.com/6.jpeg",
//       alt: "Illustrations by my fav AarzooAly",
//     },
//   ];
//  useEffect(() => {
//     // Example API request
//      getData("/api/banner/")
//       .then((res) => {
//         // Assuming backend returns: [{ imageUrl, title, id }]
//         const formatted = res.data.map((item) => ({
//           src: item.imageUrl,
//           alt: item.title || "banner",
//         }));
//         setImages(formatted);
//       })
//       .catch((err) => console.error("Error fetching images:", err));
//   }, []);
//   return (
//     <div className="flex h-full w-full items-center justify-center overflow-hidden bg-[#f5f4f3]">
//       <Carousel_002 className="" images={images} loop />
//     </div>
//   )
// }

// export default MobileSwiperCard



// const Carousel_002 = ({
//   images,
//   className,
//   showPagination = false,
//   showNavigation = false,
//   loop = true,
//   autoplay = false,
//   spaceBetween = 40,
// }: {
//   images: { src: string; alt: string }[];
//   className?: string;
//   showPagination?: boolean;
//   showNavigation?: boolean;
//   loop?: boolean;
//   autoplay?: boolean;
//   spaceBetween?: number;
// }) => {
//   const css = `
//   .Carousal_002 {
//     padding-bottom: 50px !important;
//   }
//   `;
//   return (
//     <motion.div
//       initial={{ opacity: 0, translateY: 20 }}
//       animate={{ opacity: 1, translateY: 0 }}
//       transition={{
//         duration: 0.3,
//         delay: 0.5,
//       }}
//       className={cn("relative w-full max-w-3xl", className)}
//     >
//       <style>{css}</style>

//       <Swiper
//         spaceBetween={spaceBetween}
//         autoplay={
//           autoplay
//             ? {
//                 delay: 1000,
//                 disableOnInteraction: false,
//               }
//             : false
//         }
//         effect="cards"
//         grabCursor={true}
//         loop={loop}
//         pagination={
//           showPagination
//             ? {
//                 clickable: true,
//               }
//             : false
//         }
//         navigation={
//           showNavigation
//             ? {
//                 nextEl: ".swiper-button-next",
//                 prevEl: ".swiper-button-prev",
//               }
//             : false
//         }
//         className="Carousal_002 h-[380px] w-[260px]"
//         modules={[EffectCards, Autoplay, Pagination, Navigation]}
//       >
//         {images.map((image, index) => (
//           <SwiperSlide key={index} className="rounded-3xl">
//             <img
//               className="h-full w-full object-cover"
//               src={image.src}
//               alt={image.alt}
//             />
//           </SwiperSlide>
//         ))}
//         {showNavigation && (
//           <div>
//             <div className="swiper-button-next after:hidden">
//               <ChevronRightIcon className="h-6 w-6 text-white" />
//             </div>
//             <div className="swiper-button-prev after:hidden">
//               <ChevronLeftIcon className="h-6 w-6 text-white" />
//             </div>
//           </div>
//         )}
//       </Swiper>
//     </motion.div>
//   );
// };

// export { Carousel_002 };

 


//  import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, EffectCards, Navigation, Pagination } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/effect-cards";
// import "swiper/css/pagination";
// import "swiper/css/navigation";
// import { getData } from "../../utils/api";
// const cn = (...classes) => classes.filter(Boolean).join(" ");
// const MobileSwiperCard = () => {
//   // Add this at the top of your file


//   const [images, setImages] = useState([]);

//   useEffect(() => {
//     getData("/api/product/getAllfeaturedPro")
//       .then((res) => {
//         if (res?.products && Array.isArray(res?.products)) {
//           const formatted = res?.products.map((item) => ({
//             src: item?.images[0],
//             alt: item.title || "banner",
//           }));
//           setImages(formatted);
           
//         }
//       })
//       .catch((err) => console.error("Error fetching images:", err));
//       // getAllProduct()
//   }, []);

//   return (
//     <div className="flex h-full w-full items-center justify-center overflow-hidden bg-[#f5f4f3]">
//       <Carousel_002 images={images} loop autoplay />
//     </div>
//   );
// };

// export default MobileSwiperCard;

// // const Carousel_002 = ({
// //   images,
// //   className,
// //   showPagination = false,
// //   showNavigation = false,
// //   loop = true,
// //   autoplay = false,
// //   spaceBetween = 40,
// // }) => {
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, translateY: 20 }}
// //       animate={{ opacity: 1, translateY: 0 }}
// //       transition={{ duration: 0.3, delay: 0.5 }}
// //       className={`relative w-full max-w-3xl ${className || ""}`}
// //     >
// //       <Swiper
// //         spaceBetween={spaceBetween}
// //         autoplay={
// //           autoplay
// //             ? {
// //                 delay: 2000,
// //                 disableOnInteraction: false,
// //               }
// //             : false
// //         }
// //         effect="cards"
// //         grabCursor={true}
// //         loop={loop}
// //         pagination={
// //           showPagination
// //             ? {
// //                 clickable: true,
// //               }
// //             : false
// //         }
// //         navigation={
// //           showNavigation
// //             ? {
// //                 nextEl: ".swiper-button-next",
// //                 prevEl: ".swiper-button-prev",
// //               }
// //             : false
// //         }
// //         className="Carousal_002 h-[380px] w-[260px]"
// //         modules={[EffectCards, Autoplay, Pagination, Navigation]}
// //       >
// //         {images.map((image, index) => (
// //           <SwiperSlide key={index} className="rounded-3xl overflow-hidden">
// //             <img
// //               className="h-full w-full object-cover"
// //               src={image.src}
// //               alt={image.alt}
// //               loading="lazy"
// //             />
// //           </SwiperSlide>
// //         ))}

// //         {showNavigation && (
// //           <div>
// //             <div className="swiper-button-next after:hidden">
// //               <ChevronRightIcon className="h-6 w-6 text-white" />
// //             </div>
// //             <div className="swiper-button-prev after:hidden">
// //               <ChevronLeftIcon className="h-6 w-6 text-white" />
// //             </div>
// //           </div>
// //         )}
// //       </Swiper>
// //     </motion.div>
// //   );
// // };

// // export { Carousel_002 };

// const Carousel_002 = ({
//   images,
//   className,
//   showPagination = false,
//   showNavigation = false,
//   loop = true,
//   autoplay = false,
//   spaceBetween = 40,
// }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, translateY: 20 }}
//       animate={{ opacity: 1, translateY: 0 }}
//       transition={{ duration: 0.3, delay: 0.5 }}
//       className={cn("relative w-full flex justify-center", className)}
//     >
//       <Swiper
//         spaceBetween={spaceBetween}
//         autoplay={
//           autoplay
//             ? {
//                 delay: 2500,
//                 disableOnInteraction: false,
//               }
//             : false
//         }
//         effect="cards"
//         grabCursor={true}
//         loop={loop}
//         pagination={
//           showPagination
//             ? {
//                 clickable: true,
//               }
//             : false
//         }
//         navigation={
//           showNavigation
//             ? {
//                 nextEl: ".swiper-button-next",
//                 prevEl: ".swiper-button-prev",
//               }
//             : false
//         }
//         modules={[EffectCards, Autoplay, Pagination, Navigation]}
//         className="
//           Carousal_002 
//           h-[250px] w-[170px]
//           sm:h-[350px] sm:w-[240px]
//           md:h-[400px] md:w-[280px]
//           lg:h-[450px] lg:w-[320px]
//           xl:h-[480px] xl:w-[360px]
//           transition-all duration-300
//         "
//       >
//         {images.map((image, index) => (
//           <SwiperSlide key={index} className="rounded-3xl overflow-hidden">
//             <img
//               className="h-full w-full  object-center"
//               src={image.src}
//               alt={image.alt}
//               loading="lazy"
//             />
//           </SwiperSlide>
//         ))}

//         {showNavigation && (
//           <div>
//             <div className="swiper-button-next after:hidden">
//               <ChevronRightIcon className="h-6 w-6 text-white" />
//             </div>
//             <div className="swiper-button-prev after:hidden">
//               <ChevronLeftIcon className="h-6 w-6 text-white" />
//             </div>
//           </div>
//         )}
//       </Swiper>
//     </motion.div>
//   );
// };

// export { Carousel_002 };





import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCards, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { getData } from "../../utils/api";

// ✅ Utility for merging class names
const cn = (...classes) => classes.filter(Boolean).join(" ");

const MobileSwiperCard = () => {
  const [images, setImages] = useState([]);
  const swiperRef = useRef(null);

  useEffect(() => {
    getData("/api/product/getAllfeaturedPro")
      .then((res) => {
        if (res?.products && Array.isArray(res?.products)) {
          const formatted = res.products
            .filter((item) => item?.images?.[0])
            .map((item) => ({
              src: item.images[0],
              alt: item.title || "banner",
            }));
          setImages(formatted);

          // ✅ wait a tick, then force swiper to update
          setTimeout(() => {
            if (swiperRef.current) {
              swiperRef.current.swiper.update();
            }
          }, 500);
        }
      })
      .catch((err) => console.error("Error fetching images:", err));
  }, []);

  return (
    <div className="flex shadow-md h-full w-full items-center justify-center overflow-hidden !p-3 bg-[#f5f4f3]">
      <Carousel_002 images={images} loop autoplay swiperRef={swiperRef} />
    </div>
  );
};

export default MobileSwiperCard;

const Carousel_002 = ({
  images,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
  spaceBetween = 40,
  swiperRef,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ duration: 0.3, delay: 0.5 }}
      className={cn("relative w-full flex justify-center", className)}
    >
      <Swiper
        ref={swiperRef}
        spaceBetween={spaceBetween}
        autoplay={
          autoplay
            ? {
                delay: 2500,
                disableOnInteraction: false,
              }
            : false
        }
        effect="cards"
        grabCursor={true}
        loop={loop}
        pagination={showPagination ? { clickable: true } : false}
        navigation={
          showNavigation
            ? {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }
            : false
        }
        modules={[EffectCards, Autoplay, Pagination, Navigation]}
        className="
          Carousal_002 
          h-[250px] w-[170px]
          sm:h-[350px] sm:w-[240px]
          md:h-[400px] md:w-[280px]
          lg:h-[450px] lg:w-[320px]
          xl:h-[480px] xl:w-[360px]
          transition-all duration-300
        "
      >
        {images.map((image, index) => (
          <SwiperSlide key={index} className="rounded-2xl overflow-hidden">
            <img
              className="h-full w-full object-cover"
              src={image.src}
              alt={image.alt}
              loading="lazy"
              onLoad={() => swiperRef.current?.swiper?.update()}
            />
          </SwiperSlide>
        ))}

        {showNavigation && (
          <div>
            <div className="swiper-button-next after:hidden">
              <ChevronRightIcon className="h-6 w-6 text-white" />
            </div>
            <div className="swiper-button-prev after:hidden">
              <ChevronLeftIcon className="h-6 w-6 text-white" />
            </div>
          </div>
        )}
      </Swiper>
    </motion.div>
  );
};

export { Carousel_002 };
