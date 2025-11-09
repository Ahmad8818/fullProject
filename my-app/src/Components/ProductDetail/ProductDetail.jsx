import React, { useState , useRef, useEffect } from 'react'
import Rating from '@mui/material/Rating';
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation  } from 'swiper/modules';
import './Style.css'
import { useNavigate, useParams } from 'react-router-dom';
import { getData } from '../../utils/api';
import CircularProgress from '@mui/material/CircularProgress';

const ProductDetail = () => {
    const [product , setProduct]=useState()
  const {id} = useParams();
const [showMore, setShowMore] = useState(false);
const [data, setData]=useState([])
const [activeTab,setAvtiveTab] =useState(0)
const getReview = async () => {
  await getData(`/api/user/getReview?productId=${id}`).then((res)=>{
    
    setData(res?.reviews)
    // props.count(res?.reviews?.length)
  })
}
    useEffect(()=>{
   getData(`/api/product/${id}`).then((res)=>{
    setProduct(res?.product)
    console.log(res?.product)
    getReview()
   })
    },[id])

  const navigate = useNavigate();
  
        const [slideIndex ,setSlideIndex] = useState(0)
        const zoomSlideBig = useRef();
        const zoomSlideSml = useRef();
    const goto = (i)=>{
    setSlideIndex(i)
    zoomSlideSml.current.swiper.slideTo(i)
    zoomSlideBig.current.swiper.slideTo(i)
    }
 

return (
  <>
    <section className="py-5 bg-white">
      <div className="flex items-center justify-between px-2 mt-3">
        <h2 className="text-[18px] font-[600]">Product Details</h2>
      </div>

      {product?._id ? (
        <>
          {/* Product Detail Section */}
          <div className="container flex flex-col lg:flex-row gap-6 mt-4">
            {/* Left Side: Image Zoom Section */}
            <div className="productZoomContainer  w-full lg:w-[40%] overflow-hidden">
              {product?.images?.length > 0 && (
                <div className="flex   sm:flex-row gap-2">
                  {/* Thumbnail Slider */}
                  <div className="slider  w-[30vw] sm:!w-[20%] lg:!w-[15%] flex sm:flex-col">
                    <Swiper
                      ref={zoomSlideSml}
                      slidesPerView={4}
                      spaceBetween={10}
                      navigation={true}
                      direction={"vertical"}
                      modules={[Navigation]}
                      className="zoomProThumbSlider productArrow h-[400px] sm:h-[450px] overflow-hidden"
                    >
                      {product?.images.map((img, ind) => (
                        <SwiperSlide key={ind}>
                          <div
                            className={`item rounded-md overflow-hidden cursor-pointer group ${
                              slideIndex === ind
                                ? "opacity-100"
                                : "opacity-40"
                            }`}
                            onClick={() => goto(ind)}
                          >
                            <img
                              src={img}
                              alt="productdetailzoom"
                              className="w-full h-24 object-cover transition-all group-hover:scale-105"
                            />
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>

                  {/* Main Zoomed Image */}
                  <div className="zoomContainer w-full sm:w-[80%] lg:w-[85%] h-[300px] sm:h-[500px] overflow-hidden rounded-md">
                    <Swiper
                      ref={zoomSlideBig}
                      slidesPerView={1}
                      spaceBetween={0}
                      navigation={false}
                    >
                      {product?.images.map((img, ind) => (
                        <SwiperSlide key={ind}>
                          <InnerImageZoom src={img} zoomType="hover" zoomScale={1} />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </div>
              )}
            </div>

            {/* Right Side: Product Details */}
            <div className="productContent w-full lg:w-[60%] lg:h-[70vh] overflow-hidden px-3 sm:px-5">
              <h1 className="text-[22px] sm:text-[24px] font-[600] mb-2 text-[#000000d0] leading-tight">
                {product?.title || "Men Comfort Cuban Collar Solid Polycotton Casual Shirt"}{" "}
                & {product?.catName}
              </h1>

              <div className="flex flex-col gap-3">
                {/* Brand + Rating */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[16px] text-gray-500">
                    Brand:{" "}
                    <span className="font-[500] text-black">
                      {product?.brand}
                    </span>
                  </span>
                  <Rating
                    readOnly
                    value={Number(product?.rating) || 0}
                    size="small"
                    precision={0.5}
                  />
                  <span className="text-[13px] cursor-pointer">
                    Reviews ({product?.review?.length || 0})
                  </span>
                </div>

                {/* Category */}
                <span className="text-[16px] text-gray-500">
                  Category:{" "}
                  <span className="font-[500] text-black">
                    {product?.catName}
                  </span>
                </span>

                {/* RAM */}
                {product?.proCatRam?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[16px] text-gray-500">RAM:</span>
                    {product.proCatRam.map((ram, ind) => (
                      <span
                        key={ind}
                        className="font-[500] text-black bg-[#f1e9e9] px-2 py-0.5 rounded"
                      >
                        {ram}
                      </span>
                    ))}
                  </div>
                )}

                {/* Size */}
                {product?.size?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[16px] text-gray-500">Size:</span>
                    {product.size.map((s, ind) => (
                      <span
                        key={ind}
                        className="font-[500] text-black bg-[#f1e9e9] px-2 py-0.5 rounded"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                {/* Weight */}
                {product?.productWeight?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[16px] text-gray-500">Weight:</span>
                    {product.productWeight.map((w, ind) => (
                      <span
                        key={ind}
                        className="font-[500] text-black bg-[#f1e9e9] px-2 py-0.5 rounded"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                )}

                {/* Published */}
                <span className="text-[16px] text-gray-500">
                  Published:{" "}
                  <span className="font-[500] text-black">
                    {product?.createdAt?.split("T")[0]}
                  </span>
                </span>

                {/* Description */}
                <div className="mt-5">
                  <h1 className="text-[20px] font-semibold text-black mb-1">
                    Description
                  </h1>
                  <p className="text-[15px] text-[#000000b2] font-[500]">
                    {showMore
                      ? product.description
                      : product.description?.slice(0, 100) +
                        (product.description?.length > 100 ? "..." : "")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews + Tabs Section */}
          <div className="review container mt-8">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-6 flex-wrap">
                <span
                  className={`!ms-3 transition text-[17px] font-[500] cursor-pointer ${
                    activeTab === 0 && "text-[#ff5252]"
                  }`}
                  onClick={() => setAvtiveTab(0)}
                >
                  Review ({data?.length || 0})
                </span>
                <span
                  className={`transition text-[17px] font-[500] cursor-pointer ${
                    activeTab === 1 && "text-[#ff5252]"
                  }`}
                  onClick={() => setAvtiveTab(1)}
                >
                  Description
                </span>
              </div>

              {/* Review Section */}
              {activeTab === 0 && (
                 <div className="w-full lg:w-[95%] shadow-md !ms-5 !p-5 rounded-md text-[#000000d5]   ">
                     
                 <div className="w-full ">
                   <h2 className='text-[18px] font-[600]  '>Customer questions & answers</h2>
                   {
                    data?.length !==0 && 
                      
                         <div className="reviewScroll w-full max-h-[300px] overflow-y-scroll overflow-x-hidden !mt-4 ">
                          { 
                          data?.map((item,ind)=>{
                            return(
               <div className="review !mb-5 !pt-5 w-full flex justify-between items-center" key={ind}>
                       <div className="info w-[60%] flex items-center  gap-5 ">
                     <div className="img w-[80px] h-[80px] overflow-hidden rounded-full object-cover   ">
                     
                     {
                            item?.images !== 0 ? 
                              <img src={item?.images}
                               alt=" review img "
                               className='w-[50px] rounded-full h-[50px] lg:w-[79px] lg:h-[79px]  object-cover ' />
                             
                              :
                              <img 
                              src={"/userAvatar.jpg"}
                              alt="image profile " />
                            }
                        
                     </div>
                     <div className="w-[80%]">
                     <h4 className=' text-[13px] lg:text-[16px] font-[600] ' >{item?.name}</h4>
                     <h5 className='font-[550] !text-[11px] lg:text-[13px] ' >{item?.createdAt.split("T")[0]}</h5>
                     <p className='!mt-1 !text-[15px]  '>{item?.review} </p>
                     </div>
                       </div>
                         <Rating   name="size-small" readOnly defaultValue={item?.rating} 
                         onChange={(e, newValue)=>({
                          ...review,
                          rating: e.target.value,
                         })}
                         size="8" />
                 
                     </div>
                            )
                          })
                        }
                    
                 
                  
                 </div>
                      
              
                   
                   }
                  
                 
                 
                   
                 </div>
                 </div>
              )}

               

              {/* Description Tab */}
              {activeTab === 1 && (
                <div className="des mt-5">
                  <h1 className="text-[20px] font-semibold mb-1 text-black">
                    Description
                  </h1>
                  <p className="text-[15px] text-[#000000b2] font-[500]">
                    {product?.description}
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center h-96">
          <CircularProgress color="inherit" />
        </div>
      )}
    </section>
  </>
);






// return (
//     <>
//       <section className="py-5 bg-white">
//         <div className="flex items-center justify-between px-2 mt-3">
//           <h2 className="text-[18px] font-[600]">Product Details</h2>
//         </div>

//         {product?._id ? (
//           <>
//             <div className="container flex flex-col md:flex-row gap-6 items-start">
//               {/* ==== IMAGE SECTION ==== */}
//               <div className="flex  md:flex-row gap-4 w-full md:w-[40%] overflow-hidden">
//                 {/* Main Image */}
//                 <div className="zoomContainer w-full md:w-[75%] h-[400px] rounded-md overflow-hidden">
//                   <Swiper
//                     ref={zoomSlideBig}
//                     slidesPerView={1}
//                     spaceBetween={0}
//                     navigation={false}
//                     onSlideChange={(swiper) => setSlideIndex(swiper.activeIndex)}
//                   >
//                     {product?.images?.map((img, ind) => (
//                       <SwiperSlide key={ind}>
//                         <InnerImageZoom
//                           src={img}
//                           zoomType="hover"
//                           zoomScale={1.2}
//                           className="w-full h-full object-cover"
//                         />
//                       </SwiperSlide>
//                     ))}
//                   </Swiper>
//                 </div>

//                 {/* Small Images beside main image */}
//                 <div className="slider w-full md:w-[25%]">
//                   <Swiper
//                     ref={zoomSlideSml}
//                     slidesPerView={4}
//                     spaceBetween={10}
//                     navigation={true}
//                     direction={"horizantal"}
//                     modules={[Navigation]}
//                     className="zoomProThumbSlider productArrow h-[400px]"
//                   >
//                     {product?.images?.map((img, ind) => (
//                       <SwiperSlide key={ind}>
//                         <div
//                           className={`item rounded-md overflow-hidden cursor-pointer group ${
//                             slideIndex === ind
//                               ? "opacity-100 border-2 border-blue-500"
//                               : "opacity-50"
//                           }`}
//                           onClick={() => goto(ind)}
//                         >
//                           <img
//                             src={img}
//                             className="w-full h-[90px] object-cover transition-all group-hover:scale-105"
//                             alt="product thumbnail"
//                           />
//                         </div>
//                       </SwiperSlide>
//                     ))}
//                   </Swiper>
//                 </div>
//               </div>

//               {/* ==== CONTENT SECTION ==== */}
//               <div className="productContent w-full md:w-[60%] pr-4">
//                 <h1 className="text-[24px] font-[600] mb-2 text-[#000000d0]">
//                   {product?.title || "Product Name"} & {product?.catName}
//                 </h1>

//                 <div className="flex flex-col gap-3">
//                   <div className="flex items-center gap-3">
//                     <span className="text-[16px] text-gray-400">
//                       Brand :
//                       <span className="font-[400] opacity-75 text-black ml-1">
//                         {product?.brand}
//                       </span>
//                     </span>
//                     <Rating
//                       readOnly
//                       value={Number(product?.rating) || 0}
//                       size="small"
//                       precision={0.5}
//                     />
//                     <span className="text-[13px] cursor-pointer">
//                       Review(4)
//                     </span>
//                   </div>

//                   <span className="text-[16px] text-gray-400">
//                     Category :
//                     <span className="font-[500] opacity-75 text-black ml-1">
//                       {product?.catName}
//                     </span>
//                   </span>

//                   {product?.proCatRam?.length > 0 && (
//                     <span className="text-[16px] text-gray-400">
//                       RAM:
//                       {product?.proCatRam?.map((ram, ind) => (
//                         <span
//                           className="font-[500] ml-2 bg-[#f1e9e9] px-2 rounded"
//                           key={ind}
//                         >
//                           {ram}
//                         </span>
//                       ))}
//                     </span>
//                   )}

//                   {product?.size?.length > 0 && (
//                     <span className="text-[16px] text-gray-400">
//                       SIZE:
//                       {product?.size?.map((size, ind) => (
//                         <span
//                           className="font-[500] ml-2 bg-[#f1e9e9] px-2 rounded"
//                           key={ind}
//                         >
//                           {size}
//                         </span>
//                       ))}
//                     </span>
//                   )}

//                   {product?.productWeight?.length > 0 && (
//                     <span className="text-[16px] text-gray-400">
//                       Weight:
//                       {product?.productWeight?.map((weight, ind) => (
//                         <span
//                           className="font-[500] ml-2 bg-[#f1e9e9] px-2 rounded"
//                           key={ind}
//                         >
//                           {weight}
//                         </span>
//                       ))}
//                     </span>
//                   )}

//                   <div className="flex items-center gap-3">
//                     <span className="text-[16px] text-gray-400">
//                       Reviews:
//                       <span className="font-[500] opacity-75 text-black ml-1">
//                         {product?.review?.length > 0
//                           ? product?.review?.length
//                           : "(0)"}
//                       </span>
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-3">
//                     <span className="text-[16px] text-gray-400">
//                       Published:
//                       <span className="font-[500] opacity-75 text-black ml-1">
//                         {product?.createdAt?.split("T")[0]}
//                       </span>
//                     </span>
//                   </div>
//                 </div>

//                 {/* Description */}
//                 <div className="mt-5 w-full">
//                   <h1 className="text-[20px] text-[#000000] font-sans mb-2">
//                     Description
//                   </h1>
//                   {product?.description && (
//                     <p className="text-[15px] text-[#000000b2] font-[500]">
//                       {showMore
//                         ? product.description
//                         : product.description.slice(0, 100) +
//                           (product.description.length > 100 ? "..." : "")}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* ==== REVIEW SECTION ==== */}
//             <div className="review w-full container mt-8">
//               <div className="flex flex-col gap-8 mb-3">
//                 <div className="flex items-center gap-8 mb-5">
//                   <span
//                     className={`cursor-pointer text-[17px] font-[500] ${
//                       activeTab === 0 ? "text-[#ff5252]" : ""
//                     }`}
//                     onClick={() => setAvtiveTab(0)}
//                   >
//                     Review (5)
//                   </span>
//                   <span
//                     className={`cursor-pointer text-[17px] font-[500] ${
//                       activeTab === 1 ? "text-[#ff5252]" : ""
//                     }`}
//                     onClick={() => setAvtiveTab(1)}
//                   >
//                     Description
//                   </span>
//                 </div>

//                 {activeTab === 1 && (
//                   <div className="mt-5 w-full">
//                     <h1 className="text-[20px] text-[#000000] mb-1 font-sans">
//                       Description
//                     </h1>
//                     <p className="text-[15px] text-[#000000b2] font-[500]">
//                       {product?.description}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </>
//         ) : (
//           <div className="flex items-center justify-center h-[400px]">
//             <CircularProgress color="inherit" />
//           </div>
//         )}
//       </section>
//     </>
//   );

}

export default ProductDetail