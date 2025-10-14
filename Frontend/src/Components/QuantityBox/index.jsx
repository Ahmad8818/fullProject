import React, { useState } from 'react'
import Button from '@mui/material/Button'
import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";


import  './QtyBox.css'
const QuantityBox = (props) => {
// const [qtyVal ,setQtyVal] = useState(1)

// const plusQtyVal = ()=>{
//   setQtyVal(qtyVal+1)
// }
// const subQtyVal =()=>{


// if (qtyVal===1){
//   setQtyVal(1)
// }else{setQtyVal(qtyVal-1)}
// }

  return (
    <>
    <div className="quantityBox flex items-center !mt-2 relative ">
      <span className=' w-full !pl-3 h-[41px] text-[15px] !p-2 border
         border-[rgba(0,0,0,0.2)] rounded-md '  > {props?.quantity} </span>
        {/* <input type="number" className=' w-full !pl-3 h-[41px] text-[15px] !p-2 border
         border-[rgba(0,0,0,0.2)] rounded-md '  value={qtyVal}  /> */}
         <div className="counter flex items-center flex-col justify-between h-[40px] !top-0 !right-0 !z-50 absolute ">
         <Button className=' !w-[30px] !min-w-[30px] !h-[20px]  !text-[#000000ab] hover:!bg-gray-200 '
            onClick={props?.addQty}><FaAngleUp /></Button>
         <Button className=' !w-[30px] !min-w-[30px] !h-[20px] !text-[#000000ab] hover:!bg-gray-200 '
        onClick={props?.removeQty}><FaAngleDown /></Button>

    </div>
    
    </div>
    
     </>
  )
}

export default QuantityBox