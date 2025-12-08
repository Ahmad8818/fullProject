// import React, { useContext, useEffect, useState } from 'react'
// import Tabs from '@mui/material/Tabs';
// import Tab from '@mui/material/Tab';
// import Box from '@mui/material/Box';
// import './PopularProduct.css'
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/pagination';
// import { Navigation } from 'swiper/modules';
// import ProductItems from './ProductItems';
// import { myContext } from '../../App';
// import { getData } from '../../utils/api';
// import ProductSlider from './ProductSlider';
// import ProductLoading from '../ProductLoading';
// const ProductHeader = (props) => {
// const currentYear = new Date().getFullYear();
// const currentMonthName = new Date().toLocaleDateString('en-US', { month: 'long' });
// const context = useContext(myContext)
// // material tabs
//  const [value, setValue] = React.useState(0);
//  const [popularProData,setPopularProData] = useState([])
//  const [isLoading, setIsLoading] = useState(false)
// // const getFilterProduct = async () => {
// //   getData(`/api/product/getAllProductBYCatId/${id}`).then((res)=>{
// //   })
// // }
// useEffect(()=>{
//   // getFilterProduct();
// },[])

// useEffect(()=>{
//    getData(`/api/product/getAllProductBYCatId/${context?.catData[0]?._id}`).then((res)=>{
//     setIsLoading(true)
//     setPopularProData(res?.products)
//     setIsLoading(false)
//   })
// },[context?.catData])



//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };
// const filterByCatId = (id)=>{
//     setPopularProData([])

//  getData(`/api/product/getAllProductBYCatId/${id}`).then((res)=>{

//     setPopularProData(res?.products)
//   })
// }

//   return (
//     <>
//     <div className="container  ">
//         <div className="flex items-center justify-between">
//             <div className="leftSec  text-[#000000b4]">
//            <h2 className='text-[22px] font-[600] ' >Popular Product</h2>
//            <p className='text-[16px] font-[400] '>Do not miss the current offers until the end of {currentMonthName}.</p>
//             </div>
//             <div className="rightSec">
//         <Box sx={{ maxWidth: { xs: 320, sm: 800 }, bgcolor: 'background.paper' }}>
//       <Tabs
//         value={value}
//         onChange={handleChange}
//         variant="scrollable"
//         scrollButtons="auto"
//         aria-label="scrollable auto tabs example"
//       >
//         {
//           context?.catData.length !== 0 ? context?.catData.map((cat ,ind)=>{
//             return(
//             <Tab label={cat.name} onClick={()=> filterByCatId(cat?._id)} />

//             )
//           }):
//           <p>no Category Found</p>
//         }
       
        
        
//       </Tabs>
//     </Box>
//             </div>

//         </div>
//           {/* <ProductLoading/> */}
        
//     </div>
// {
  
//     popularProData?.length === 0 &&
//       <ProductLoading/>
      
     
//        }

//     {
//       popularProData?.length !== 0 && 
//         <ProductSlider items={6} data={popularProData} />

//     }

    
//     </>
//   )
// }

// export default ProductHeader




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
    const currentMonthName = new Date().toLocaleDateString('en-US', { month: 'long' });
    const context = useContext(myContext)

    // material tabs
    const [value, setValue] = React.useState(0);
    const [popularProData, setPopularProData] = useState([])
    const [isLoading, setIsLoading] = useState(false) // Initial state should be false
//todo:test
const fetchProducts = async (id) => {
  if (!id) return; // Prevent fetching if id is not available

  setIsLoading(true); // Start loading
  setPopularProData([]); // Clear previous data

  try {
    const res = await getData(`/api/product/getAllProductBYCatId/${id}`);
    setPopularProData(res?.products || []);
  } catch (error) {
    console.error("Error fetching products:", error);
    setPopularProData([]); // Ensure data is empty on error
  } finally {
    setIsLoading(false); // Stop loading regardless of success/fail
  }
};

    // const fetchProducts = (id) => {
    //     if (!id) return; // Prevent fetching if id is not available

    //     setIsLoading(true); // Start loading
    //     setPopularProData([]); // Clear previous data
        
    //     getData(`/api/product/getAllProductBYCatId/${id}`).then((res) => {
    //         setPopularProData(res?.products || []);
    //     }).catch(error => {
    //         console.error("Error fetching products:", error);
    //         setPopularProData([]); // Ensure data is empty on error
    //     }).finally(() => {
    //         setIsLoading(false); // Stop loading regardless of success/fail
    //     });
    // }

    // Effect for initial load based on the first category
    useEffect(() => {
        if (context?.catData?.length > 0) {
            fetchProducts(context.catData[0]?._id);
        }
    }, [context?.catData]);


    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const filterByCatId = (id) => {
        // setValue is handled by the Tabs component onChange prop (handleChange)
        fetchProducts(id);
    }

    return (
        <>
            <div className="container ">
                <div className="flex items-center justify-between flex-col lg:flex-row">
                    <div className="leftSec w-full lg:w-[40%] text-[#000000b4] ">
                        <h2 className='sm:text-[16px] md:text-[18px] lg:text-[22px] font-[600] ' >Popular Product</h2>
                        <p className='text-[14px]  lg:text-[16px] font-[400] '>Do not miss the current offers until the end of {currentMonthName}.</p>
                    </div>
                    <div className="rightSec w-full lg:w-[60%]">
                        <Box
                         sx={{ 
                            // maxWidth: { xs: 320, sm: 800 },
                          bgcolor: 'background.paper' }}
                          className='!w-full'
                          >
                            <Tabs
                                value={value}
                                onChange={handleChange}
                                variant="scrollable"
                                scrollButtons="auto"
                                aria-label="scrollable auto tabs example"
                            >
                                {
                                    context?.catData?.length !== 0 ? context?.catData.map((cat, ind) => {
                                        return (
                                            <Tab
                                                key={ind} // Add a key for the map
                                                label={cat.name}
                                                // Call filterByCatId on click to fetch data
                                                onClick={() => filterByCatId(cat?._id)}
                                            />
                                        )
                                    }) :
                                        <p>no Category Found</p>
                                }
                            </Tabs>
                        </Box>
                    </div>
                </div>
            </div>

            {/* **NEW LOGIC FOR DISPLAYING LOADING/NO DATA/SLIDER** */}
            {isLoading ? (
                // 1. Show loader while data is being fetched
                <ProductLoading />
            ) : (
                popularProData?.length === 0 ? (
                    // 2. Show "No Product Found" when loading is complete and data is empty
                    <div className="container py-8 text-center h-[40vh] flex items-center justify-center ">
                        <p className='text-[30px] text-[#ff5252] font-[600] font-serif'>
                            No Popular Products Found for this Category.
                        </p>
                    </div>
                ) : (
                    // 3. Show slider when loading is complete and data is present
                    <ProductSlider items={6} data={popularProData} />
                )
            )}
        </>
    )
}

export default ProductHeader