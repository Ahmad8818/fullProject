import React, { useContext, useEffect, useRef, useState } from 'react'
import ProductZoom from '../../Components/ProductZoom'
import ProductSlider from '../../Components/PopularProduct/ProductSlider';
import Review from './Review';
import ProductContent from './ProductContent';
import CircularProgress from '@mui/material/CircularProgress';
import { useParams } from 'react-router-dom';
import { getData } from '../../utils/api';
import { myContext } from '../../App';
const ProductDetail = (props) => {
  const {id}  = useParams()
  const context = useContext(myContext)
  const reviewsSection = useRef();
const [activeTab,setAvtiveTab] =useState(0)
const [proDetail , setProDetail ] = useState([])
const [isLoading, setIsLoading] = useState(false)
const [reviewCount ,setReviewCount] = useState(0)
const [relatedPro, setRelatedPro] = useState([])
 const [popularProData,setPopularProData] = useState([])
//todo:test
// 1️⃣ Fetch reviews
useEffect(() => {
  const fetchReviews = async () => {
    try {
      const res = await getData(`/api/user/getReview?productId=${id}`);
      setReviewCount(res?.reviews?.length || 0);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      context?.alertBox?.("error", "Failed to fetch reviews");
    }
  };

  fetchReviews();
}, [id]);

// 2️⃣ Fetch popular products by category
useEffect(() => {
  const fetchPopularProducts = async () => {
    try {
      if (context?.catData?.[0]?._id) {
        const res = await getData(`/api/product/getAllProductBYCatId/${context.catData[0]._id}`);
        setPopularProData(res?.products || []);
      }
    } catch (error) {
      console.error("Error fetching popular products:", error);
      context?.alertBox?.("error", "Failed to fetch popular products");
    }
  };

  fetchPopularProducts();
}, [context?.catData]);

// 3️⃣ Fetch product details and related products
useEffect(() => {
  const fetchProductDetails = async () => {
    try {
      setIsLoading(true);

      // Fetch main product
      const res = await getData(`/api/product/${id}`);
      setProDetail(res?.product || {});

      // Fetch related products by subcategory
      if (res?.product?.subCatId) {
        const relatedRes = await getData(`/api/product/getAllProductBySubCatId/${res.product.subCatId}`);
        if (relatedRes?.success === true) {
          const filterProductData = relatedRes?.products?.filter((item) => item._id !== id);
          setRelatedPro(filterProductData || []);
        }
      }

    } catch (error) {
      console.error("Error fetching product details or related products:", error);
      context?.alertBox?.("error", "Failed to fetch product details");
    } finally {
      // Slight delay for loading effect
      setTimeout(() => setIsLoading(false), 500);
    }
  };

  fetchProductDetails();
  window.scrollTo(0, 0);

}, [id]);

// useEffect(()=>{
//   getData(`/api/user/getReview?productId=${id}`).then((res)=>{
      
//       setReviewCount(res?.reviews?.length)
//     })
// },[id])
// useEffect(()=>{
//    getData(`/api/product/getAllProductBYCatId/${context?.catData[0]?._id}`).then((res)=>{
//     setPopularProData(res?.products)
    
//   })
// },[context?.catData])
// useEffect(()=>{
//   setIsLoading(true)
//  getData(`/api/product/${id}`).then((res)=>{
//   setProDetail(res?.product)
//   getData(`/api/product/getAllProductBySubCatId/${res.product.subCatId}`).then((res)=>{
//     if(res?.success === true){
//       const filterProductData = res?.products?.filter((item)=> item._id !== id)
// setRelatedPro(filterProductData)
// // setRelatedPro(res?.products)
//     }
    
// })
//   setTimeout(()=>{
//   setIsLoading(false)

//   },500)
//  }) 



//   window.scrollTo(0,0)
// },[id])
const goToReviews = ()=>{
  window.scrollTo({
    top: reviewsSection?.current.offsetTop-170,
    behavior: 'smooth',
  })
  setAvtiveTab(1)
}
   return (
    <>

    {
        isLoading === true ?
        <div className="flex items-center justify-center h-115">
           <CircularProgress   sx={{ color: '#ff5252' }} />
        </div>       
    :
     <section className='!py-5 bg-white  '>
      
<div className="container flex flex-col lg:flex-row  gap-4 items-start lg:items-center   ">
    <div className="productZoomContainer w-full lg:w-[40%]    overflow-hidden  ">
     <ProductZoom images={proDetail?.images} />
    </div>
     <div className="productContent w-full lg:w-[60%] h-[70vh] overflow-hidden !pr-10 !ms-5 !pl-7 overflow-y-scroll ">
      <ProductContent _id={id} data={popularProData} goToReviews={goToReviews}  item={proDetail}  reviewCount={reviewCount}   />
 
     </div>
   
   
</div>
<div className="review w-full container !mt-8 ">
<div className="flex items-center gap-8 !mb-5 ">
<span className={` transition text-[17px] font-[500] cursor-pointer ${activeTab===0 && 'text-[#ff5252]'} `}
onClick={()=>{setAvtiveTab(0)}}>Description</span>
<span className={` transition text-[17px] font-[500] cursor-pointer ${activeTab===1 && 'text-[#ff5252]'} `}
onClick={()=>{setAvtiveTab(1)}} ref={reviewsSection}>Review ({reviewCount})</span>

</div>
{
  // description
activeTab === 0 && ( 
<div className="w-full shadow-md !p-5 rounded-md text-[#000000d5]  ">
  <div className="w-[50%] font-[500] font-serif text-[#000000bb] ">
{proDetail?.description}

  </div>

</div>
) 
}

{
  // Review
  activeTab === 1 && (
   <>
   {
proDetail?.length !== 0 &&
       <Review  productId={proDetail?._id } count={setReviewCount} />

   }
   </>
    
  )
}

</div>
{/* <hr className='text-[#00000044] !mt-10 w-[60%] !ms-70 ' /> */}
<div className="container">
   <h2 className=' !px-10 !pt-10 text-[22px] font-[600] !pb-[-10] text-[#000000d0] ' >Related Product</h2>
    <ProductSlider  items={6} data={relatedPro} />
</div>
    </section>
      }
   
    
    </>
  )
}

export default ProductDetail