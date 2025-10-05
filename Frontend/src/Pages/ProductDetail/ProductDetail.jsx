import React, { useState } from 'react'
import ProductZoom from '../../Components/ProductZoom'
import ProductSlider from '../../Components/PopularProduct/ProductSlider';
import Review from './Review';
import ProductContent from './ProductContent';
const ProductDetail = (props) => {
const [activeTab,setAvtiveTab] =useState(0)
   return (
    <>
    <section className='!py-5 bg-white  '>
<div className="container flex gap-4 items-center   ">
    <div className="productZoomContainer w-[40%]   overflow-hidden  ">
     <ProductZoom />
    </div>
     <div className="productContent w-[60%] h-[70vh] overflow-hidden !pr-10 !ms-5 !pl-7 ">
      <ProductContent   />

     </div>
    {/* <div className="productContent w-[60%] h-[70vh] overflow-hidden !pr-10 !ms-5 !pl-7 ">
     <h1 className=' text-[24px] font-[600] !mb-2 text-[#000000d0]  '>
          Men Comfort Cuban Collar Solid Polycotton Casual Shirt
     </h1>
     <div className="flex items-center gap-3">
         <span className=' text-[13px] text-gray-400 '>
          Brand : <span className='font-[500] opacity-75 text-[black] '>Campus Sutra</span>
         </span>
            <Rating name="size-small" readOnly defaultValue={4} size="small" />
         <span className=' text-[13px] cursor-pointer '>Review(4)</span>
         
     </div>
     <div className="flex items-center gap-5 !mb-0  !mt-4 ">
          <span className="oldPrice line-through text-gray-500 font-[500] text-[18px] ">$58.00</span>
          <span className="Price text-[#ff5252] font-[600]  text-[22px] ">$58.00</span>
            <span>Available In Stock: <span className='text-[#059c05e8] font-bold text-[15px]  '>8486 Items</span></span>
         
        </div>
        <p className='!mt-3 !pr-10 !mb-5'>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
          when an unknown printer took a galley of type and scrambled it to make a type 
          specimen book.
        </p>
        <div className="flex items-center gap-3">
          <span className='text-[16px]  text-[#000000ce] '>Size :</span>
        
          <div className="flex items-center gap-1  actions "> 
            <Button
             className={`${productActionInd === 0 ? '!bg-[#ff5252] !text-white   ': '' }  `}
             onClick={()=>setProductActionInd(0)} >
                s
            </Button>
            <Button 
            className={`${productActionInd === 1 ? '!bg-[#ff5252] !text-white   ': '' }  `} 
            onClick={()=>setProductActionInd(1)} >
              m
            </Button>
            <Button 
            className={`${productActionInd === 2 ? '!bg-[#ff5252] !text-white   ': '' }  `} 
            onClick={()=>setProductActionInd(2)} >
              l
            </Button>
            <Button 
            className={`${productActionInd === 3 ? '!bg-[#ff5252] !text-white   ': '' }  `} 
            onClick={()=>setProductActionInd(3)} >
              Xl
            </Button>
          </div>

        </div>
       
          <p className='text-[14px] !mt-4 text-[#000000ce] '  > Free Shipping (Est. Delivery Time 2-3 Days)</p>
        <div className="flex items-center !mt-4 gap-4 ">
          <div className="qtyBoxWrapper w-[70px] ">
            <QuantityBox/>
          </div>
            <Button className='btn-org flex gap-2 !text-[12px] !font-bold' >
               <IoCartOutline className='!text-[25px]  ' />
               Add to Cart
            </Button>
               
        </div>
        
         <div className="flex items-center gap-4 !mt-8 text-[#000000c5]  ">
        <span className=' cursor-pointer link flex items-center gap-3 text-[15px] font-[500] '>
           <FaRegHeart className=' text-[20px] text-[#000000dc] ' /> Add to Wishlist
        </span>
        <span className=' cursor-pointer link flex items-center gap-3 text-[15px] font-[500] '> 
          <IoIosGitCompare className=' text-[20px] text-[#000000dc]'/>Add to Compare
        </span>

    </div>
    
    </div> */}
   
</div>
<div className="review w-full container !mt-8 ">
<div className="flex items-center gap-8 !mb-5 ">
<span className={` transition text-[17px] font-[500] cursor-pointer ${activeTab===0 && 'text-[#ff5252]'} `}
onClick={()=>{setAvtiveTab(0)}}>Description</span>
<span className={` transition text-[17px] font-[500] cursor-pointer ${activeTab===1 && 'text-[#ff5252]'} `}
onClick={()=>{setAvtiveTab(1)}}>Product Details</span>
<span className={` transition text-[17px] font-[500] cursor-pointer ${activeTab===2 && 'text-[#ff5252]'} `}
onClick={()=>{setAvtiveTab(2)}}>Review (5)</span>

</div>
{
  // description
activeTab === 0 && ( 
<div className="w-full shadow-md !p-5 rounded-md text-[#000000d5]  ">
<p className='text-[14px] !mb-[0.5rem] !mt-[0.5rem] '>
  Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat,
   exercitationem provident ea nesciunt officiis animi repellat consequatur quae fugit tempore!
   
</p>
<h4 className='text-[14px] font-[600] '>Free Shipping and Return</h4>
<p className='text-[14px] !mb-[0.5rem] !mt-[0.5rem] '>
  Free Delivery Now On Your First Order and over $200
</p>
<h4 className='text-[14px] font-[600] '>Money Return Garunty</h4>
<p className='text-[14px] !mb-[0.5rem] !mt-[0.5rem] '>
  Free Delivery Now On Your First Order and over $200
</p>
<h4 className='text-[14px] font-[600] '>Online Support</h4>
<p className='text-[14px] !mb-[0.5rem] !mt-[0.5rem] '>
  Free Delivery Now On Your First Order and over $200
</p>

</div>
) 
}
{ 
// Product detail
activeTab === 1 && ( 
<div className="w-full shadow-md !p-5 rounded-md text-[#000000d5] ">

<div class="relative overflow-x-auto">
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" class="!px-6 !py-3">
                    Product name
                </th>
                <th scope="col" class="!px-6 !py-3">
                    Color
                </th>
                <th scope="col" class="!px-6 !py-3">
                    Category
                </th>
                <th scope="col" class="!px-6 !py-3">
                    Price
                </th>
            </tr>
        </thead>
        <tbody>
            <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td scope="row" class="!px-6 !py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    Apple MacBook Pro 17"
                </td>
                <td class="!px-6 !py-4">
                    Silver
                </td>
                <td class="!px-6 !py-4">
                    Laptop
                </td>
                <td class="!px-6 1py-4">
                    $2999
                </td>
            </tr>
            <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <td scope="row" class="!px-6 !py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    Microsoft Surface Pro
                </td>
                <td class="!px-6 !py-4">
                    White
                </td>
                <td class="!px-6 !py-4">
                    Laptop PC
                </td>
                <td class="!px-6 !py-4">
                    $1999
                </td>
            </tr>
            <tr class="bg-white dark:bg-gray-800">
                <td scope="row" class="!px-6 !py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    Magic Mouse 2
                </td>
                <td class="!px-6 !py-4">
                    Black
                </td>
                <td class="!px-6 !py-4">
                    Accessories
                </td>
                <td class="!px-6 !py-4">
                    $99
                </td>
            </tr>
        </tbody>
    </table>
</div>
</div>



) 
}
{
  // Review
  activeTab === 2 && (
    <Review/>
  )
}

</div>
{/* <hr className='text-[#00000044] !mt-10 w-[60%] !ms-70 ' /> */}
<div className="container">
   <h2 className=' !px-10 !pt-10 text-[22px] font-[600] !pb-[-10] text-[#000000d0] ' >Related Product</h2>
    <ProductSlider  items={6}  />
</div>
    </section>
    
    </>
  )
}

export default ProductDetail