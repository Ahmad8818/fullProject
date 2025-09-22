import React from 'react'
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
import ProductListing from '../ProductListing/index'
import ProductDetail from '../ProductDetail/index'
const home = () => {
  return (
    < >

{/* <ProductDetail/> */}


<HomeSlider/>
<HomeCatSlider/>
{/* popular Product */}
<section className='bg-white !py-5  '>
  <PopularProduct/>
  <HomeSliderV2/>
<FreeShipping/>

{/* Banners with Latest Product */}
 <div className="latestProduct   ">
    <h2 className=' !px-10 !pt-8 text-[22px] font-[600] !pb-[-10] text-[#000000d0] ' >Latest Product</h2>
    <ProductSlider  items={6}  />
    <AddBannerSliderV2 items={4} />
  </div>
  {/* featured Product */}
  <div className="featuredProduct   ">
    <h2 className=' !px-10 !pt-8 text-[22px] font-[600] !pb-[-10] text-[#000000d0] ' >Feature Product</h2>
    <ProductSlider  items={6}  />
        {/* <AddBannerSlider items={3} /> */}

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