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
const [activeTab,setAvtiveTab] =useState(0)

    useEffect(()=>{
   getData(`/api/product/${id}`).then((res)=>{
    setProduct(res?.product)
    console.log(res?.product)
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
<section className='!py-5 bg-white  '>
<div className="flex items-center justify-between px-2 py-0 mt-3">
    <h2 className='text-[18px] font-[600] '>Product Details</h2>
</div>

{
    product?._id !== "" && product?._id !== undefined && product?._id !== null ?
    <>  
    <div className="container flex gap-4 items-center   ">
    <div className="productZoomContainer w-[40%]   overflow-hidden  ">
        {
            product?.images?.length !== 0 && 
            <div className="flex gap-3   ">
        <div className="slider w-[15%]   flex  ">
          
         <Swiper
         ref={zoomSlideSml}
         slidesPerView={4}
         spaceBetween={10}
          navigation={true} 
          direction={'vertical'}
          modules={[Navigation ]}
          className="zoomProThumbSlider productArrow  h-[450px]  overflow-hidden ">
            {
           product?.images.map((img , ind)=>{
            return(
                <SwiperSlide key={ind}>
                <div className={`item rounded-md overflow-hidden cursor-pointer group
               ${slideIndex===ind ? "opacity-100" : "opacity-30"}`} 
                onClick={()=> goto(ind)  }>
                    <img src={img} 
                    className='w-full transition-all group-hover:scale-105'
                    alt="productdetailzoom"
                    />
                </div>
            </SwiperSlide>
            )
            
           }) 
          }  
            
            </Swiper>
        </div>
        <div className="zoomContainer w-[85%] h-[500px] !overflow-hidden rounded-md ">
             <Swiper
             ref={zoomSlideBig}
         slidesPerView={1}
         spaceBetween={0}
          navigation={false} 
         
          className=" ">
             {
           product?.images.map((img , ind)=>{
            return(
              <SwiperSlide key={ind}>
        <InnerImageZoom 
        src={img}
        zoomType='hover' zoomScale={1}  />
    </SwiperSlide>  
            )
            
           }) 
          }  
     
   
            </Swiper>
        </div>
      
    </div>
        }
    
        
    </div>
    
    
     
    <div  className="productContent w-[60%] h-[70vh] overflow-hidden !pr-10 !ms-5 !pl-7 ">
       
 <h1 className=' text-[24px] font-[600] !mb-2 text-[#000000d0]  '>
          Men Comfort Cuban Collar Solid Polycotton Casual Shirt &{product?.catName}
     </h1>
     <div className="parent flex  flex-col gap-3  ">
  <div className="flex items-center gap-3 ">
         <span className='  text-[16px] text-gray-400 '>
          Brand : <span className='font-[400] opacity-75 text-[black] '>{product?.brand}</span>
         </span>
            <Rating 
            // name="size-small"
            readOnly 
            value={Number(product?.rating) || 0}

            size="small"
            precision={0.5}
            
            />
         <span className=' text-[13px] cursor-pointer '>Review(4)</span>
         
     </div>
      <span className='  text-[16px] text-gray-400 '>
          Category : <span className='font-[500] opacity-75 text-[black] '>{product?.catName}</span>
         </span>
     {
        product?.proCatRam?.length !== 0 && 
         <span className='  text-[16px] text-gray-400 '>
          RAM : 
            
            {
                product?.proCatRam?.map((ram , ind)=>{
                    return(
           <span className='font-[500] opacity-75 ml-2 text-[black] inline-block bg-[#f1e9e9] p-0.5 ' key={ind}>{ram}</span>
                    )
                })
            }
         </span>
         
     }
     
     
         {
        product?.size?.length !== 0 && 
         <span className='  text-[16px] text-gray-400 '>
           SIZE : 
            
            {
                product?.size?.map((size , ind)=>{
                    return(
           <span className='font-[500] opacity-75 ml-2 text-[black] inline-block bg-[#f1e9e9] p-0.5 ' key={ind}>{size}</span>
                    )
                })
            }
         </span>
         
     }
         
    {
        product?.productWeight?.length !== 0 && 
         <span className='  text-[16px] text-gray-400 '>
           weight : 
            
            {
                product?.productWeight?.map((weight , ind)=>{
                    return(
           <span className='font-[500] opacity-75 ml-2 text-[black] inline-block bg-[#f1e9e9] p-0.5 ' key={ind}>{weight}</span>
                    )
                })
            }
         </span>
     }
         
         
<div className="flex items-center gap-3">
         <span className='  text-[16px] text-gray-400 '>
          Review : <span className='font-[500] opacity-75 text-[black] '>Review{product?.review?.length>0 ? product?.review?.length :"(0)"  }</span>
         </span>
         
     </div>
     
     <div className="flex items-center gap-3">
         <span className='  text-[16px] text-gray-400 '>
          Published : <span className='font-[500] opacity-75 text-[black] '>{product?.createdAt?.split("T")[0]}</span>
         </span>
         
     </div>
     
     </div>
    <div className="des mt-5 w-full">
  <h1 className="!mt-2 !pr-10 !mb-1 text-[20px] text-[#000000] font-sans">
    Description
  </h1>

  {product?.description && (
    <>  
    <div className="flex ">
<p className="ml-2 !pr-10 !mb-2 text-[15px] text-[#000000b2] font-[500]">
      {showMore
        ? product.description
        : product.description.slice(0, 60) + (product.description.length > 60 ? "..." : "")}
        
    </p>
    
    </div>
    
    </>
  )}

 
</div>



   {/* <div className="des mt-5 h-150 w-full">
<h1 className='!mt-2 !pr-10 !mb-1 text-[20px] text-[#000000] font-sans  '>Description</h1>
        <p className='ml-2  !pr-10 !mb-5 text-[15px] text-[#000000b2] font-[500] '>
         {product?.description}
          
        </p>
   </div> */}
     </div>  
   
</div>
<div className="review w-full container !mt-5 ">
<div className="flex  flex-col   gap-8 !mb-3 ">

{/* <Review/> */}
<div className="review w-full container !mt-0 ms-8  ">
<div className="flex items-center gap-8 !mb-5 ">
<span className={` transition text-[17px] font-[500] cursor-pointer ${activeTab===0 && 'text-[#ff5252]'} `}
onClick={()=>{setAvtiveTab(0)}}>Review (5)</span>
<span className={` transition text-[17px] font-[500] cursor-pointer ${activeTab===1 && 'text-[#ff5252]'} `}
onClick={()=>{setAvtiveTab(1)}}>Description</span>

</div>
{
  // Review
  activeTab === 0 && (
    <>
    <div className="w-[100%] shadow-md !p-5 rounded-md text-[#000000d5]   ">
       
   <div className="w-full ">
     <div className="reviewScroll w-full max-h-[300px] overflow-y-scroll overflow-x-hidden !mt-4 ">
       <div className="review !mb-5 !pt-5 w-full flex justify-between items-center">
         <div className="info w-[60%] flex items-center  gap-3 ">
       <div className="img w-[90px] h-[90px] overflow-hidden rounded-full  ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM1-VTmjvwQMcVuZfRfr4TToVrASQb9HV9Ug&s"
           alt=" review img "
           className='w-full  ' />
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[16px] font-[600] ' >Ali hassan</h4>
       <h5 className='font-[550] text-[13px] ' >2025-03-29</h5>
       <p className='!mt-1  '>best product quality good Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Minus, tenetur? </p>
       </div>
   
         </div>
           <Rating name="size-small" readOnly defaultValue={3} size="" />
   
       </div>
   
        <div className="review !mb-5 !pt-5 w-full flex justify-between items-center">
         <div className="info w-[60%] flex items-center  gap-3 ">
       <div className="img w-[90px] h-[90px] overflow-hidden rounded-full  ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM1-VTmjvwQMcVuZfRfr4TToVrASQb9HV9Ug&s"
           alt=" review img "
           className='w-full  ' />
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[16px] font-[600] ' >Ali hassan</h4>
       <h5 className='font-[550] text-[13px] ' >2025-03-29</h5>
       <p className='!mt-1  '>best product quality good Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Minus, tenetur? </p>
       </div>
   
         </div>
           <Rating name="size-small" readOnly defaultValue={3} size="" />
   
       </div>
   
        <div className="review !mb-5 !pt-5 w-full flex justify-between items-center">
         <div className="info w-[60%] flex items-center  gap-3 ">
       <div className="img w-[90px] h-[90px] overflow-hidden rounded-full  ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM1-VTmjvwQMcVuZfRfr4TToVrASQb9HV9Ug&s"
           alt=" review img "
           className='w-full  ' />
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[16px] font-[600] ' >Ali hassan</h4>
       <h5 className='font-[550] text-[13px] ' >2025-03-29</h5>
       <p className='!mt-1  '>best product quality good Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Minus, tenetur? </p>
       </div>
   
         </div>
           <Rating name="size-small" readOnly defaultValue={3} size="" />
   
       </div>
   
        <div className="review !mb-5 !pt-5 w-full flex justify-between items-center">
         <div className="info w-[60%] flex items-center  gap-3 ">
       <div className="img w-[90px] h-[90px] overflow-hidden rounded-full  ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM1-VTmjvwQMcVuZfRfr4TToVrASQb9HV9Ug&s"
           alt=" review img "
           className='w-full  ' />
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[16px] font-[600] ' >Ali hassan</h4>
       <h5 className='font-[550] text-[13px] ' >2025-03-29</h5>
       <p className='!mt-1  '>best product quality good Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Minus, tenetur? </p>
       </div>
   
         </div>
           <Rating name="size-small" readOnly defaultValue={3} size="" />
   
       </div>
   </div>
   <br />

   </div>
   </div></>
  )
}
{
  // description
activeTab === 1 && ( 
 <div className="des mt-5 h-150 w-full">
<h1 className='!mt-2 !pr-10 !mb-1 text-[20px] text-[#000000] font-sans  '>Description</h1>
        <p className='ml-2  !pr-10 !mb-5 text-[15px] text-[#000000b2] font-[500] '>
         {product?.description}
          
        </p>
   </div> 
) 
}



</div>
</div>





</div>
</>
:
    <div className="flex items-center justify-center h-98 "><CircularProgress color='inherit'/></div>

}


    </section>
    
    </>
  )
}

export default ProductDetail