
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
//todo:test
useEffect(() => {
  const fetchFeaturedProducts = async () => {
    try {
      const res = await getData("/api/product/getAllfeaturedPro");

      if (res?.products && Array.isArray(res.products)) {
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
    } catch (err) {
      console.error("Error fetching images:", err);
      alertBox("error", "Failed to fetch featured product images");
    }
  };

  fetchFeaturedProducts();
}, []);

  // useEffect(() => {
  //   getData("/api/product/getAllfeaturedPro")
  //     .then((res) => {
  //       if (res?.products && Array.isArray(res?.products)) {
  //         const formatted = res.products
  //           .filter((item) => item?.images?.[0])
  //           .map((item) => ({
  //             src: item.images[0],
  //             alt: item.title || "banner",
  //           }));
  //         setImages(formatted);

  //         // ✅ wait a tick, then force swiper to update
  //         setTimeout(() => {
  //           if (swiperRef.current) {
  //             swiperRef.current.swiper.update();
  //           }
  //         }, 500);
  //       }
  //     })
  //     .catch((err) => console.error("Error fetching images:", err));
  // }, []);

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
