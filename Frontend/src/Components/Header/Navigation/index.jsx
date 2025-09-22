
import React from 'react'
import Navigation from './Navigation'
import CatageroyPannel from './CatageroyPannel'

const index = () => {
  return (
    <div>
      <Navigation/>
     {/* <CatageroyPannel/>  */}
        
        </div>
  )
}

export default index
// import React from 'react'
// import '../Navigation/style.css'
// import { Button } from '@mui/material'
// import { AiOutlineMenuFold } from "react-icons/ai";
// import { FaAngleDown } from "react-icons/fa6";
// import {Link} from 'react-router-dom';
// import { GoRocket } from "react-icons/go";
// const Navigation = () => {
//   return (
//     <nav className='py-2 bg-[#FDFDFD] border-b-2  border-gray-100'>
//         <div className="container flex items-center justify-end gap-8  ">
//             <div className="col1 w-[20%] ">
//                 <Button className='w-full gap-2 !text-[13px] !text-[#000000cb] !font-bold  ' >
//                     <AiOutlineMenuFold className='!font-bold text-[18px]  ' /> Shop by Catagories
//                  <FaAngleDown className='font-bold ml-auto text-[13px] ' /></Button>
//             </div>
//             <div className="col2 w-[60%] ">
//                 <ul className='flex items-center gap-2 ' >
//                     <li className='list-none'>
                        
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Home</Button>
//                     </li>
//                      <li className='list-none'>
                       
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Fashion</Button>
//                     </li>
//                      <li className='list-none'>
                       
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Electronics</Button>
//                     </li>
//                      <li className='list-none'>
                        
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Bags</Button>
//                     </li>
//                      <li className='list-none'>
                       
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Footwear</Button>
//                     </li>
//                      <li className='list-none'>
                       
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Groceries</Button>
//                     </li>
//                      <li className='list-none'>
                       
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Beauty</Button>
//                     </li>
//                      <li className='list-none'>
                       
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Wellness</Button>
//                     </li>
//                      <li className='list-none'>
                        
//                         <Button className='link transition !font-bold !text-gray-600 hover:!text-[#ff5252] '>Jewellery</Button>
//                     </li>
                    
//                 </ul>
//             </div>
//             <div className="col3 w-[20%]  ">
//               <p className='text-[14px] font-[500] text-[#00000085] flex gap-2 items-center    '> <GoRocket className='text-[18px]  ' />Free International Delivery</p>
//             </div>
//         </div>
//     </nav> 
//   )
// }

// export default Navigation