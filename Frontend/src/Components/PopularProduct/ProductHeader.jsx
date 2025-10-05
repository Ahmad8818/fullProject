import React, { useContext, useEffect, useState } from 'react'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import './PopularProduct.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';
import ProductItems from './ProductItems';
import { myContext } from '../../App';
import { getData } from '../../utils/api';
import ProductSlider from './ProductSlider';
import ProductLoading from '../ProductLoading';
const ProductHeader = (props) => {
const currentYear = new Date().getFullYear();
const currentMonthName = new Date().toLocaleDateString('en-US', { month: 'long' });
const context = useContext(myContext)
// material tabs
 const [value, setValue] = React.useState(0);
 const [popularProData,setPopularProData] = useState([])
// const getFilterProduct = async () => {
//   getData(`/api/product/getAllProductBYCatId/${id}`).then((res)=>{
//     console.log(res)
//   })
// }
useEffect(()=>{
  // getFilterProduct();
},[])

useEffect(()=>{
   getData(`/api/product/getAllProductBYCatId/${context?.catData[0]?._id}`).then((res)=>{
    console.log(res?.products)
    setPopularProData(res?.products)
  })
},[context?.catData])



  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
const filterByCatId = (id)=>{
    setPopularProData([])

 getData(`/api/product/getAllProductBYCatId/${id}`).then((res)=>{

    console.log(res?.products)
    setPopularProData(res?.products)
  })
}

  return (
    <>
    <div className="container  ">
        <div className="flex items-center justify-between">
            <div className="leftSec  text-[#000000b4]">
           <h2 className='text-[22px] font-[600] ' >Popular Product</h2>
           <p className='text-[16px] font-[400] '>Do not miss the current offers until the end of {currentMonthName}.</p>
            </div>
            <div className="rightSec">
        <Box sx={{ maxWidth: { xs: 320, sm: 800 }, bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable auto tabs example"
      >
        {
          context?.catData.length !== 0 ? context?.catData.map((cat ,ind)=>{
            return(
            <Tab label={cat.name} onClick={()=> filterByCatId(cat?._id)} />

            )
          }):
          <p>no Category Found</p>
        }
       
        
        
      </Tabs>
    </Box>
            </div>

        </div>
          {/* <ProductLoading/> */}
        
    </div>
.{
    popularProData?.length === 0 &&
      <ProductLoading/>
       }

    {
      popularProData?.length !== 0 && 
        <ProductSlider items={6} data={popularProData} />

    }

    
    </>
  )
}

export default ProductHeader