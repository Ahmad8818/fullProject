import React, { useContext, useEffect, useState } from 'react'
import HomeSlider from '../../Components/HomeSlider/homeSlider'
import HomeCatSlider from '../../Components/HomeSlider/HomeCatSlider'
import FreeShipping from './FreeShipping'
import Banners from '../../Components/Banners/index'
import PopularProduct from '../../Components/PopularProduct/index'
import ProductSlider from '../../Components/PopularProduct/ProductSlider'
import AddBannerSlider from '../../Components/Banners/AddBannerSlider'
import AddBannerSliderV2 from '../../Components/Banners/AddBannerSliderV2'
import BlogItem from '../../Components/BlogItem/index'
import Footer from '../../Components/Footer/index'
import HomeSliderV2 from '../../Components/HomeSliderV2/index'
import ProductListing from '../ProductListing/ProductListing'
import ProductDetail from '../ProductDetail/index'
import ProductHeader from '../../Components/PopularProduct/ProductHeader'
import { getData } from '../../utils/api'
import { myContext } from '../../App'
import ProductLoading from '../../Components/ProductLoading'
import ProductGridLoading from '../../Components/ProductLoading/productGridLoading'
import HomeBannerLoading from '../../Components/BannerLoading/homeBannerLoading'
import MobileSwiperCard from '../../Components/MobileSwiperCard/MobileSwiperCard'
 
const home = () => {
  
 const context = useContext(myContext)
 const [popularProData,setPopularProData] = useState([])
 const [featuredProData,setFeaturedProData] = useState([])
 const [bannerV2,setBannerV2] = useState([])
 
//  const getFeaturedProduct = async () => {
//     setFeaturedProData([])
//    const res = await getData(`/api/product/getAllfeaturedPro`).then((res)=>{
//     setFeaturedProData(res?.products)
//   })
// }
// const getBannerV2 = async () => {
//     setBannerV2([])
//   const res= await  getData(`/api/bannerV1/`).then((res)=>{
//     setBannerV2(res?.data)
//   })
// }
const getFeaturedProduct = async () => {
  try {
    setFeaturedProData([]); // clear before fetch
    
    const res = await getData(`/api/product/getAllfeaturedPro`);
    setFeaturedProData(res?.products);
    
  } catch (error) {
    console.error("Error fetching featured products:", error);
  }
};

const getBannerV2 = async () => {
  try {
    setBannerV2([]); // clear before fetch
    
    const res = await getData(`/api/bannerV1/`);
    setBannerV2(res?.data);

  } catch (error) {
    console.error("Error fetching Banner V2:", error);
  }
};

// useEffect(()=>{
//     setPopularProData([])
//   getData(`/api/product/getAllProduct`).then((res)=>{
//     setPopularProData(res?.products)
//   })
//   getFeaturedProduct();
//   getBannerV2();
//   window.scrollTo(0,0)

// },[])
useEffect(() => {
  const fetchData = async () => {
    try {
      // Clear previous data
      setPopularProData([]);

      // Fetch all products
      const res = await getData(`/api/product/getAllProduct`);
      setPopularProData(res?.products);

      // Other API calls
      await getFeaturedProduct();
      await getBannerV2();

      // Scroll top
      window.scrollTo(0, 0);

    } catch (error) {
      console.error("Error in useEffect fetch:", error);
    }
  };

  fetchData();
}, []);

 

  return (
<>

<HomeSlider/>

<HomeCatSlider/>
{/* popular Product */}
<div className="bg-[white] !py-5 !mb-5">
  <PopularProduct/>

  </div>
<section className='bg-white !py-5   '>
  
{/* <HomeSliderV2 slide={popularProData}/> */}
<HomeSliderV2  />

  
  
<FreeShipping/>

{/* Banners with Latest Product */}
 <div className="latestProduct   ">
    <h2 className=' !px-10 !pt-8 text-[22px] font-[600] !pb-[-10] text-[#000000d0] ' >Latest Product</h2>
    {
      popularProData?.length === 0 &&
      <ProductLoading/>
    }
    {
      popularProData?.length !== 0 && 
        <ProductSlider items={6} data={popularProData} />
    }
    <AddBannerSliderV2 items={4} />
  </div>
  {/* featured Product */}
  <div className="featuredProduct   ">
    <h2 className=' !px-10 !pt-8 text-[22px] font-[600] !pb-[-10] text-[#000000d0] ' >Feature Product</h2>
    {
      featuredProData?.length === 0 &&
      <ProductLoading/>
    }
    {
      featuredProData?.length !== 0 && 
        <ProductSlider items={6} data={featuredProData} />
    }
    {/* {
       bannerV2?.length !==0 && 
    ( <AddBannerSlider items={3} data={bannerV2} />)
   } */}
{
  context?.windowWidth < 992 ?
  
  <MobileSwiperCard/>
:<>  
 {Array.isArray(bannerV2) && bannerV2.length > 0 && (
  <AddBannerSlider items={3} data={bannerV2} />
)}
</>
}

   
  </div>
</section>

{/* Blogs */}
<section className='py-5 pt-0 !pb-8 bg-white blogSection '>
<div className="container">
  <BlogItem/>

</div>
</section>
</>
  )
}

export default home