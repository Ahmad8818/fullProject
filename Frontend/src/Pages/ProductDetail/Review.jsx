import React from 'react'
import TextField from '@mui/material/TextField';
import Rating from '@mui/material/Rating';
import  Button  from '@mui/material/Button';

const Review = () => {
  return (
   <>
   <div className="w-[80%] shadow-md !p-5 rounded-md text-[#000000d5]   ">
       
   <div className="w-full ">
     <h2 className='text-[18px] font-[600]  '>Customer questions & answers</h2>
     <div className="reviewScroll w-full max-h-[300px] overflow-y-scroll overflow-x-hidden !mt-4 ">
       <div className="review !mb-5 !pt-5 w-full flex justify-between items-center">
         <div className="info w-[60%] flex items-center  gap-3 ">
       <div className="img w-[90px] h-[90px] overflow-hidden rounded-full  ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM1-VTmjvwQMcVuZfRfr4TToVrASQb9HV9Ug&s"
           alt=" review img "
           className='w-full  ' />
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[16px] font-[600] ' >Ali hassan</h4>
       <h5 className='font-[550] text-[13px] ' >2025-03-29</h5>
       <p className='!mt-1  '>best product quality good Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Minus, tenetur? </p>
       </div>
   
         </div>
           <Rating name="size-small" readOnly defaultValue={3} size="" />
   
       </div>
   
        <div className="review !mb-5 !pt-5 w-full flex justify-between items-center">
         <div className="info w-[60%] flex items-center  gap-3 ">
       <div className="img w-[90px] h-[90px] overflow-hidden rounded-full  ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM1-VTmjvwQMcVuZfRfr4TToVrASQb9HV9Ug&s"
           alt=" review img "
           className='w-full  ' />
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[16px] font-[600] ' >Ali hassan</h4>
       <h5 className='font-[550] text-[13px] ' >2025-03-29</h5>
       <p className='!mt-1  '>best product quality good Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Minus, tenetur? </p>
       </div>
   
         </div>
           <Rating name="size-small" readOnly defaultValue={3} size="" />
   
       </div>
   
        <div className="review !mb-5 !pt-5 w-full flex justify-between items-center">
         <div className="info w-[60%] flex items-center  gap-3 ">
       <div className="img w-[90px] h-[90px] overflow-hidden rounded-full  ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM1-VTmjvwQMcVuZfRfr4TToVrASQb9HV9Ug&s"
           alt=" review img "
           className='w-full  ' />
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[16px] font-[600] ' >Ali hassan</h4>
       <h5 className='font-[550] text-[13px] ' >2025-03-29</h5>
       <p className='!mt-1  '>best product quality good Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Minus, tenetur? </p>
       </div>
   
         </div>
           <Rating name="size-small" readOnly defaultValue={3} size="" />
   
       </div>
   
        <div className="review !mb-5 !pt-5 w-full flex justify-between items-center">
         <div className="info w-[60%] flex items-center  gap-3 ">
       <div className="img w-[90px] h-[90px] overflow-hidden rounded-full  ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM1-VTmjvwQMcVuZfRfr4TToVrASQb9HV9Ug&s"
           alt=" review img "
           className='w-full  ' />
       </div>
       <div className="w-[80%]">
       <h4 className=' text-[16px] font-[600] ' >Ali hassan</h4>
       <h5 className='font-[550] text-[13px] ' >2025-03-29</h5>
       <p className='!mt-1  '>best product quality good Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Minus, tenetur? </p>
       </div>
   
         </div>
           <Rating name="size-small" readOnly defaultValue={3} size="" />
   
       </div>
   </div>
   <br />
   
      <div className="reviewForm">
       <h2 className='text-[18px] font-[600]'>Add Review</h2>
   <form  className='w-full !mt-5'>
      <TextField
             id="outlined-multiline-flexible"
             label="Write a review"
             multiline
             rows={4}
             className='w-full !mb-5'
           />
   </form>
           <Rating name="size-small"  defaultValue={3} size="" />
   <div className="flex items-center !mt-5">
   <Button className='btn-org2 transition'>Submit Review</Button>
   </div>
       </div> 
   </div>
   </div>
   </>
  )
}

export default Review