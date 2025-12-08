import React, { useContext, useEffect, useState } from 'react'
import SideBar from '../../Components/Sidebar/SideBar'
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ProductItems from '../../Components/PopularProduct/ProductItems'
import ProductItemView from '../../Components/ProductItemView'
import Pagination from '@mui/material/Pagination';
 import { IoGridSharp } from "react-icons/io5";
import { BiMenuAltLeft } from "react-icons/bi";
import ProductGridLoading from '../../Components/ProductLoading/productGridLoading';
import ProductLoading from '../../Components/ProductLoading';
import { getData, postData } from '../../utils/api';
import { useParams } from 'react-router-dom';
import { myContext } from '../../App';

 
const productListing = () => {
  const { id } = useParams();
const context = useContext(myContext)
const [productData, setProductData]=useState([])
const [isLoading, setIsLoading]= useState(false)
const [page, setPage]=useState(1)
const [totalPages, setTotalPages]=useState(1)
const [selectSortVal, setSeletSortVal] = useState("Name A to Z")


const [itemView, setItemView] = useState('grid')
const [anchorEl, setAnchorEl] = React.useState(null);
const open = Boolean(anchorEl);


const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
 

const handleClose = () => {
    setAnchorEl(null);
  };

  //todo:test
  const handleSortBy = async (name, order, product, value) => {
  setSeletSortVal(value);

  try {
    const res = await postData(`/api/product/sortBy`, {
      product: product,
      sortBy: name,
      order: order,
    });

    setProductData(res);
    setAnchorEl(null);

  } catch (error) {
    console.error("Sort Error:", error);
    context?.alertBox("error", "Failed to sort products");
  }
};

  // const handleSortBy = (name, order, product, value)=>{
  //   setSeletSortVal(value);
  //   postData(`/api/product/sortBy`,{
  //     product:product,
  //     sortBy:name,
  //     order:order
  //   }).then((res)=>{
  //     setProductData(res)
  //     setAnchorEl(null)
  //   })
  // }


  return (
    <>
    <section className=' !pb-0 '>
    
    <div className="bg-white !p-2" >
     <div className="container flex gap-3 ">
      
       {/* <div
  className={`sideBarWrapper fixed left-0 top-0 h-[70vh] w-full bg-white z-[102] 
              lg:static lg:h-full lg:w-[16%] lg:z-[100] !p-3 lg:!p-0  
              transition-all duration-300 ease-in-out
              ${context?.openFilter ? 'opacity-100 visible translate-x-0' : 'opacity-0 invisible -translate-x-full'}`}
> */}
<div className={`sideBarWrapper fixed lg:static left-0 top-0 h-[70vh] w-full lg:!h-full lg:w-[16%] bg-white z-[102] lg:z-[100] transition-all duration-300 ease-in-out
  ${context?.openFilter ? 'translate-x-0 opacity-100 visible' : 'translate-x-[-100%] opacity-0 invisible'}
  lg:translate-x-0 lg:opacity-100 lg:visible`}>
        <SideBar
        productData={productData}
        setProductData={setProductData}
        isLoading={isLoading}
        setIsLoading = {setIsLoading} 
        page={page}
        setTotalPages={setTotalPages}
          />
      </div>
     {
  context?.windowWidth < 992 &&
  <div
    className={`overlay fixed top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)]
                z-[50] ${context?.openFilter ? 'block' : 'hidden'}`}
    onClick={()=>context?.setOpenFilter(false)}
  ></div>
}
     
     
     
      {/* {
        context?.windowWidth < 992 &&
<div className={`overlay w-full h-full !bg-[rgba(0,0,0,0.5)] fixed top-0 left-0 z-101 
                 ${context?.openFilter === true ? '!block' : 'hidden'}`}></div>

      } */}

      {/* rightBar */}
       <div className="rightContent w-full  lg:!w-[84%] !py-3  ">
        <div className="w-full !ms-4  !p-2 !mb-1 !rounded-md flex items-center justify-between bg-[#f1f1f1]">
            <div className="col1 flex items-center   gap-0 itemViewAction ">
              <Button className={` !w-[40px] !h-[40px] !min-w[40px]  !rounded-full !text-[#000]
               ${itemView === "list" && 'active' } `}
                onClick={()=>setItemView('list')}  >
                <BiMenuAltLeft className='text-[rgba(0,0,0,0.7)  ]  '/>
              </Button>
              <Button  className={` !w-[40px] !h-[40px] !min-w[40px]  !rounded-full !text-[#000]
               ${itemView === "grid" && "active" } `}
                onClick={()=>setItemView('grid')} >
                <IoGridSharp className='text-[rgba(0,0,0,0.7) ] '/>
              </Button>
                <span className='text-[#000000ce] hidden sm:block md:block lg:block text-[14px] font-[500]'>
              There are {productData?.product?.length || 0} Products
                   </span>
            </div>
            <div className="col2 !ml-auto flex items-center justify-end !pr-4 gap-3 ">
              <span className=' text-[#000000ce] text-[14px] font-[500]  '>Short By </span>
             
      <Button
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        className=' !bg-white !text-[12px] !text-[#000000ec] !capitalize '
      >
        {selectSortVal}
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
      >
        <MenuItem onClick={()=>{handleSortBy('name' ,'asc' ,productData, 'Name A to Z')}}
         className=' !text-[13px] !text-[#000000ec] !capitalize '>
          Name A to Z
        </MenuItem>
         <MenuItem onClick={()=>{handleSortBy('name' ,'desc' ,productData, 'Name Z to A')}}
         className=' !text-[13px] !text-[#000000ec] !capitalize '>
          Name Z to A
        </MenuItem>
        <MenuItem onClick={()=>{handleSortBy('price' ,'desc' ,productData, 'Price high to low ')}}
         className='  !text-[13px] !text-[#000000ec] !capitalize '>
          Price high to low 
        </MenuItem>
        <MenuItem onClick={()=>{handleSortBy('price' ,'asc' ,productData, 'Price low to high ')}}
         className='  !text-[13px] !text-[#000000ec] !capitalize '>
          Price low to high 
        </MenuItem>
        
      </Menu>
   
            </div>
        </div>

        <div className={`grid ${itemView === 'grid' ? 
        ' grid-cols-2 sm:grid-cols-3  md:grid-cols-3 lg:grid-cols-4  ' 
        :
         'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-1 '} gap-5 `}>
          {
            itemView === 'grid' ?
            <>
            {
              isLoading === true ? <ProductLoading  view={itemView}/>
              :
              productData?.product?.length !== 0 && productData.product?.map((item, ind)=>{
                return(
               <ProductItems  key={ind} item={item} />
                )
              })
            }
           
            </>
            : 
            <>

             {
              isLoading === true ? <ProductGridLoading view={itemView}/>
              :
              productData?.product?.length !== 0 && productData?.product?.map((item, ind)=>{
                return(
               <ProductItemView   key={ind} item={item} />
                )
              })
            }
             
             
            
            </> 

          }
            
             
        </div>
        {
          totalPages > 1 &&
        <div className="flex items-center justify-center !mt-5">
         <Pagination 
        count={totalPages}
        showFirstButton showLastButton
        page={page}
        onChange={(e,value)=>setPage(value)}
           />
        </div>
        }
        
         
        </div> 
       
     </div>
     
    </div>

     
      
    </section>
    </>
  )
}

export default productListing