import React, { useContext, useEffect, useState } from 'react'
import './PopularProduct.css'
import { Link } from 'react-router-dom'
import Rating from '@mui/material/Rating';
import { FaRegHeart } from "react-icons/fa";
import { IoGitCompareOutline } from "react-icons/io5";
import { MdZoomOutMap } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa6";
import Button from '@mui/material/Button';
import { myContext } from '../../App';
import { FaMinus } from "react-icons/fa";
import { deleteData, editData } from '../../utils/api';
const ProductItems = (props) => {
  const context = useContext(myContext)
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const [cartItem, setCartItem] = useState([])

  const addToCart= (product, userId, quantity, setIsAdded)=>{
    context?.addToCart(product, userId, quantity, setIsAdded )
    setIsAdded(true)

  }
useEffect(() => {

  // ✅ Always treat cartData as an array
  const cartItems = Array.isArray(context?.cartData) ? context.cartData : [];

  // ✅ Use strict equality (not includes)
  const item = cartItems.find(
    (cartItem) => cartItem?.productId === props?.item?._id
  );
  if (item) {
    setQuantity(item?.quantity)
    
    setCartItem([item]);
    setIsAdded(true);
  } else {
    setCartItem([]);
    setIsAdded(false);
    setQuantity(1)

  }
}, [context?.cartData, props?.item?._id]);



  // useEffect(()=>{
  //   const item = context?.cartData.filter((cartItem)=>
  //     cartItem.productId?.includes(props?.item?._id)
  //   )
  //   setQuantity(item[0]?.quantity)
  //   if (item?.length !== 0) {
  //     setCartItem(item)
  //   setIsAdded(true);
  // } 
     
  // },[ props?.item?._id])

  const removeQty = ()=>{
 if(quantity !== 1 && quantity > 1){
    setQuantity(quantity - 1)
    }else{
      setQuantity(1)
    }
    if(quantity === 1){
      deleteData(`/api/cart/delete/${ cartItem[0]?._id}`).then((res)=>{
       setIsAdded(false)
       
        context?.alertBox("success",  "item delete Successfully")
         context?.getCartItems();


      })
    }else{
       const obj = {
      _id:cartItem[0]?._id,
      quantity:quantity - 1,
      subTotal: props?.item?.price * (quantity -1)


    }
    editData(`/api/cart/update`,obj).then((res)=>{

    })
    }
  }
  const addQty = ()=>{
    setQuantity(quantity  + 1)
    const obj = {
      _id:cartItem[0]?._id,
      quantity:quantity + 1,
      subTotal: props?.item?.price * ( quantity + 1 )


    }
    editData(`/api/cart/update`,obj).then((res)=>{
         context?.alertBox("success",res?.data?.message)
         context?.getCartItems();
    })

            
  }




  return (
    <div className='productItems w-[210px] relative rounded-md shadow-lg hover:shadow-gray-300 overflow-hidden !m-4   border-1 border-[rgba(0,0,0,0.1)] '>
      <div className="imgWrapper group w-[100%]  relative  ">
        <Link to={`productDetail/${props?.item?._id}`}>
        <div className="img !h-[220px] !overflow-hidden ">
        <img className='!rounded-md w-full  ' 
        src={props?.item?.images[0]} 
        alt="product1"  />
        <img className='!rounded-md w-full !overflow-hidden !absolute top-0 left-0 
         opacity-0 group-hover:opacity-100 transition-all duration-800 h-[215px] group-hover:scale-105  '
        src={props?.item?.images[1]} 
         alt="product1"  />

        </div>
       </Link>
        <span className='flex items-center absolute top-[10px] left-[10px] z-50 bg-[#ff5252] text-white rounded-lg !p-1 !text-[12px] '>{props?.item.discount}</span>
     
      <div className="actions !py-4 !absolute top-[-200px] right-[5px] !z-50 flex flex-col items-center 
          gap-2 w-[50px] transition-all duration-800 transform   group-hover:top-[15px]
             group-hover:opacity-100  opacity-0 pointer-events-none group-hover:pointer-events-auto    ">
           <Button className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'>
              <MdZoomOutMap onClick={()=>context. handleOpenProDetail(true , props?.item)} className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
            </Button>
           <Button className='  !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full  group '>
              <FaRegHeart className=' text-[18px] !text-black hover:!text-white  group-hover:text-white' />
            </Button>
            <Button  className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'>
              <IoGitCompareOutline className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
            </Button>
            
          </div>
      </div>
      <div className="info !p-3 !py-4 bg-[rgba(247,247,247)] ">
        <h6 className='!capitalize text-[13px] text-gray-500 font-[600] '><Link  to={`productDetail/${props?.item?._id}`} className='link transition-all' >{props?.item.brand}</Link></h6>
        <h3 className=' title  !mt-1 text-[15px] font-[600] !mb-1 text-[rgba(0,0,0,0.73)] ' ><Link  to={`productDetail/${props?.item?._id}`} className='link transition-all' >{props?.item.name?.substr(0,20) +'...'} </Link></h3>
        <Rating name="size-small" readOnly defaultValue={props?.item.rating} size="medium" />
        <div className="flex items-center gap-4 ">
          <span className="oldPrice line-through text-gray-500 font-[500] text-[15px] ">{props?.item.oldPrice}</span>
          <span className="Price text-[#ff5252] font-[600]  text-[15px] ">{props?.item.price}</span>

         
        </div>
        <div className="btn !mt-1 !mb-2 flex items-center justify-center w-full bg-none">
          {
          isAdded === false ?
          <Link to={`productDetail/${props?.item?._id}`}>
            <Button onClick={()=>addToCart(props?.item, context?.userData?._id, quantity )} className='btn-org2 flex gap-2'> <IoCartOutline className='text-[24px]  ' />Add to Cart</Button>
          </Link>
          :
          <div className=" !mt-2 !mb-2 flex items-center justify-between overflow-hidden rounded-full border w-full border-[rgba(0,0,0,0.1)] ">
          <Button className='!min-w-[35px] !w-[35px] !h-[30px] !bg-[#f1f1f1] !rounded-none  '
          onClick={removeQty}
          ><FaMinus className='text-[red]' /></Button>
          <span>{quantity}</span>
          <Button className='!min-w-[35px] !w-[35px] !h-[30px]  !bg-[#ff5252] !rounded-none  '
          onClick={addQty}
          ><FaPlus className='text-white' /></Button>
        </div>

          }
          </div>
      



         
        
      </div>
     
    </div>
  )
}

export default ProductItems