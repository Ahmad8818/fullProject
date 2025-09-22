import React, { useState } from 'react'
import SideBar from '../../Components/Sidebar/index'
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

 
const productListing = () => {



  const [itemView, setItemView] = useState('grid')
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <>
    <section className=' !pb-0 '>
      {/* <div className="container" >
       <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/" className='link transition'>
          Home
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href='/'
          className='link transition'
        >
          Fashion
        </Link>
       
      </Breadcrumbs>
      </div> */}
      
         
      
    <div className="bg-white !p-2" >
     <div className="container flex gap-3 ">
      <div className="sideBarWrapper !w-[16%] h-full bg-white  ">
        <SideBar/>
      </div>
      {/* rightBar */}
       <div className="rightContent !w-[84%] !py-3  ">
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
                <span className=' text-[#000000ce] text-[14px] font-[500]  '>There are 25 Products </span>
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
        Sales, higest to lowest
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
        <MenuItem onClick={handleClose}
         className=' !text-[13px] !text-[#000000ec] !capitalize '>
          Sales, higest to lowest
        </MenuItem>
        <MenuItem onClick={handleClose}
         className=' !text-[13px] !text-[#000000ec] !capitalize '>
          Relevance 
        </MenuItem>
        <MenuItem onClick={handleClose}
         className=' !text-[13px] !text-[#000000ec] !capitalize '>
          Name A to Z
          </MenuItem>
        <MenuItem onClick={handleClose}
         className='  !text-[13px] !text-[#000000ec] !capitalize '>
          Price high to low 
        </MenuItem>
        <MenuItem onClick={handleClose}
         className='  !text-[13px] !text-[#000000ec] !capitalize '>
          Price low to high 
        </MenuItem>
        
      </Menu>
   
            </div>
        </div>
        <div className={`grid ${itemView === 'grid' ? 
        ' grid-cols-5 md:grid-cols-5 ' 
        :
         'grid grid-cols-1 md:grid-cols-1 '} gap-5`}>
          {
            itemView === 'grid' ?
            <>
           <ProductItems/>
            <ProductItems/>
            <ProductItems/>
            <ProductItems/>
            <ProductItems/>
            <ProductItems/>
            <ProductItems/>
            </>
            : 
            <>
             
             <ProductItemView/>
             <ProductItemView/>
             <ProductItemView/>
             <ProductItemView/>
             <ProductItemView/>
             <ProductItemView/>
             <ProductItemView/>
             <ProductItemView/>
             <ProductItemView/>

            
            </> 

          }
            
             
        </div>
        <div className="flex items-center justify-center !mt-5">
         <Pagination count={10} showFirstButton showLastButton />
        </div>
         
        </div> 
       
     </div>
     
    </div>

     
      
    </section>
    </>
  )
}

export default productListing