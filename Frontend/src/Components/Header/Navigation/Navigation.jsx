
import React ,{useState} from 'react'
import '../Navigation/style.css'
import { Button } from '@mui/material'
import { AiOutlineMenuFold } from "react-icons/ai";
import { FaAngleDown } from "react-icons/fa6";
import {Link} from 'react-router-dom';
import { GoRocket } from "react-icons/go";
import CatageroyPannel from './CatageroyPannel';
const Navigation = () => {

const [open, setOpen] = useState(false);

const opencatPan = ()=>{
    setOpen(true);
}
  return (
    <>
    <nav className='py-2 bg-[#FDFDFD] border-b-2  border-gray-100'>
        <div className="container flex items-center justify-end gap-8  ">
            <div className="col1 w-[20%] ">
                <Button onClick={opencatPan} className='w-full gap-2 !text-[13px] !text-[#000000cb] !font-bold  ' >
                    <AiOutlineMenuFold className='!font-bold text-[18px]  ' /> Shop by Catagories
                 <FaAngleDown className='font-bold ml-auto text-[13px] ' /></Button>
            </div>
            <div className="col2 w-[60%]   ">
                <ul className='flex items-center gap-2 menu ' >
                    <li className='list-none'>
                        <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Home</Button>
                         </Link>
                  
                    </li>
                    {/* Fashion */}
                     <li className='list-none relative'>
                       <Link to ='/productListing' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Fashion</Button>
                        </Link>

                        <div className="submenu top-[120%] left-[0%] min-w-[200px] bg-white shadow-md absolute opacity-0 transition-all ">
                       <ul>
                        <li className='list-none w-full' >
                            {/* Men menu */}
                            <Link to='/' className='w-full'> 
                             <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>men</Button>
                            {/*  inner submenu*/}
                             <div className="submenu top-[0%] left-[100%] min-w-[200px] bg-white shadow-md absolute opacity-0 transition-all ">
                       <ul>
                        <li className='list-none w-full' >
                            <Link to='/' className='w-full'> 
                             <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>T-Shirt</Button>
                            </Link>
                           
                           
                        </li>
                        <li className='list-none w-full' >
                           <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Jeans</Button>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                             <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Suit</Button>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                                  <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Trowser-Shirt</Button>
                           </Link>
                        </li>
                       </ul>

                        </div>
                            </Link>
                           
                           
                        </li>
                        <li className='list-none w-full' >
                            {/* Women menu */}
                           <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Women</Button>
                            <div className="submenu top-[0%] left-[100%] min-w-[200px] !bg-[white] shadow-md absolute opacity-0 transition-all ">
                       <ul>
                        <li className='list-none w-full' >
                            <Link to='/' className='w-full'> 
                             <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Summer-Suit</Button>
                            </Link>
                           
                           
                        </li>
                        <li className='list-none w-full' >
                           <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Kurta</Button>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                             <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Jeans</Button>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                                  <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Saree</Button>
                           </Link>
                        </li>
                       </ul>

                        </div>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                            {/* Kids */}
                           <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Kids</Button>
                           <div className="submenu top-[0%] left-[100%] min-w-[200px] !bg-[white] shadow-md absolute opacity-0 transition-all ">
                       <ul>
                        <li className='list-none w-full' >
                            <Link to='/' className='w-full'> 
                             <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Summer-Suit</Button>
                            </Link>
                           
                           
                        </li>
                        <li className='list-none w-full' >
                           <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Kurta</Button>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                             <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Jeans</Button>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                                  <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Saree</Button>
                           </Link>
                        </li>
                       </ul>

                        </div>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                            {/* Boys */}
                                  <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Boys</Button>
                           <div className="submenu top-[0%] left-[100%] min-w-[200px] !bg-[white] shadow-md absolute opacity-0 transition-all ">
                       <ul>
                        <li className='list-none w-full' >
                            <Link to='/' className='w-full'> 
                             <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Summer-Suit</Button>
                            </Link>
                           
                           
                        </li>
                        <li className='list-none w-full' >
                           <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Kurta</Button>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                             <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Jeans</Button>
                           </Link>
                        </li>
                        <li className='list-none w-full' >
                                  <Link to='/' className='w-full'> 
                            <Button className='!text-[rgba(0,0,0,0.8)] w-full !rounded-none !text-left !justify-start hover:!text-[#ff5252]'>Saree</Button>
                           </Link>
                        </li>
                       </ul>

                        </div>
                           </Link>
                        </li>
                       </ul>

                        </div>
 
                    </li>
                     <li className='list-none'>
                       <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Electronics</Button>
                        </Link>
                    </li>
                     <li className='list-none'>
                        <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Bagss</Button>
                        </Link>
                    </li>
                     <li className='list-none'>
                       <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Footwear</Button>
                        </Link>
                    </li>
                     <li className='list-none'>
                       <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Groceries</Button>
                        </Link>
                       
                    </li>
                     <li className='list-none'>
                       <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Beauty</Button>
                        </Link>
                    </li>
                     <li className='list-none'>
                       <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Wellnes</Button>
                        </Link>
                    </li>
                     <li className='list-none'>
                        <Link to ='/' className='link  transition text-[14px] font-[500] '>
                        <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Jewellery</Button>
                        </Link>
                    </li>
                    
                </ul>
            </div>
            <div className="col3 w-[20%]  ">
              <p className='text-[14px] font-[500] text-[#00000085] flex gap-2 items-center    '> <GoRocket className='text-[18px]  ' />Free International Delivery</p>
            </div>
        </div>
    </nav> 
    <CatageroyPannel open={open} setOpen={setOpen} />
    </>
    
  )
}

export default Navigation