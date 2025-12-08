import React, { useContext, useEffect, useState } from 'react'
import Rating from '@mui/material/Rating';
import  Button  from '@mui/material/Button';
import QuantityBox from '../../Components/QuantityBox';
import { IoCartOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { IoIosGitCompare } from "react-icons/io";
import { myContext } from '../../App';
import { deleteData, editData, postData } from '../../utils/api';
import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import CircularProgress from '@mui/material/CircularProgress';

const ProductContent = (props) => {
const context = useContext(myContext)
  const [productActionInd, setProductActionInd] = useState(null)
const [isLoading, setIsLoding] = useState(false);
const [productActionInd1, setProductActionInd1] = useState(null)
const [productActionInd2, setProductActionInd2] = useState(null)
const [quantity, setQuantity] = useState(1)
const [isAdded, setIsAdded] = useState(false)
const [cartItem, setCartItem] = useState([])
const[selectedTab, setSelectedTab] = useState(null)
const [tabError, setTabError] = useState(false)

// const addToCart= (product, userId, quantity, setIsAdded)=>{
//     context?.addToCart(product, userId, quantity, setIsAdded )
//     setIsAdded(true)

//   }
useEffect(() => {

  //  Always treat cartData as an array
  const cartItems = Array.isArray(context?.cartData) ? context.cartData : [];

  const item = cartItems.find(
    (cartItem) => cartItem?.productId === props?._id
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
}, [context?.cartData, props?._id]);

  const addToCart = async (product, userId, quantity, setIsAdded)=>{
      if(userId === undefined){
context?.alertBox("error","you are not login Please login first ")
setIsAdded(false)
// setIsShowTab(false)
 
  }
     const productItem = {
    // name:product?.name,
    productTitle:product?.name,
    images:product?.images[0],
    rating:product?.rating,
    price:product?.price,
    quantity:quantity ,
    subTotal:parseInt(product?.price * quantity),
    productId:product?._id,
    countInStock:product?.countInStock,
    userId:userId,
    brand:product?.brand,
    oldPrice:product?.oldPrice,
    size:props?.item?.size?.length !== 0 ? selectedTab : '',
    weight:props?.item?.productWeight?.length !== 0 ? selectedTab : '',
    ram:props?.item?.proCatRam?.length !== 0 ? selectedTab : '',
    discount:product?.discount,
     }

  
  // context?.addToCart(productItem,  userId, quantity, setIsAdded  )
    if(props?.item?.size?.length !==0 || props?.item?.proCatRam?.length !==0  || props?.item?.productWeight?.length !==0 ){
    }else{ 
      context?.addToCart(productItem,  userId, quantity, setIsAdded  )
    setIsAdded(true)
    }


    
      
      if(productActionInd !== null){
        setIsLoding(true)
await postData(`/api/cart/add`,productItem).then((res)=>{
     setIsLoding(false)

    if(res?.error === false){
       context?.alertBox("success",res.message)

      context?.getCartItems();
    }else
      context?.(alertBox("error",res.message || 'product already in the cart'))  
  })


// context?.addToCart(productItem,  userId, quantity, setIsAdded  )
    setIsAdded(true)


  }else{
    setTabError(true)
    context?.alertBox("error","please Add size ram weight first")
  }
    
    

  }
//Todo: test
const removeQty = async () => {
  try {
    // Decrease quantity but keep minimum 1
    const newQty = quantity > 1 ? quantity - 1 : 1;
    setQuantity(newQty);

    if (newQty === 0) {
      // Remove item from cart if quantity becomes 0
      const res = await deleteData(`/api/cart/delete/${cartItem[0]?._id}`);
      context?.alertBox("success", res?.message);
      context?.getCartItems();
    } else {
      // Update quantity and subtotal
      const obj = {
        _id: cartItem[0]?._id,
        quantity: newQty,
        subTotal: props.item.price * newQty,
      };
      await editData(`/api/cart/update`, obj);
    }

  } catch (error) {
    console.error("Remove Quantity Error:", error);
    context?.alertBox("error", "Failed to update cart item");
  }
};

const addQty = async () => {
  try {
    const newQty = quantity + 1;
    setQuantity(newQty);

    const obj = {
      _id: cartItem[0]?._id,
      quantity: newQty,
      subTotal: props.item.price * newQty,
    };

    const res = await editData(`/api/cart/update`, obj);
    context?.alertBox("success", res?.data?.message || "Cart updated");
    context?.getCartItems();

  } catch (error) {
    console.error("Add Quantity Error:", error);
    context?.alertBox("error", "Failed to update cart item");
  }
};

// const removeQty =  ()=>{
//  if(quantity !== 1 && quantity > 1){
//     setQuantity(quantity - 1)
//     }else{
//       setQuantity(1)
//     }
//     if(quantity === 0){
//       deleteData(`/api/cart/delete/${ cartItem[0]?._id}`).then((res)=>{
//       //  setIsAdded(false)
       
//         context?.alertBox("success",res?.message)
//         context?.getCartItems();



//       })
//     }else{
//        const obj = {
//       _id:cartItem[0]?._id,
//       quantity:quantity - 1,
//       subTotal: props.item.price * (quantity -1)


//     }
//     editData(`/api/cart/update`,obj).then((res)=>{

//     })
//     }
//   }
//   const addQty = ()=>{
//     setQuantity(quantity  + 1)
//     const obj = {
//       _id:cartItem[0]?._id,
//       quantity:quantity + 1,
//       subTotal: props.item.price * ( quantity + 1 )


//     }
//     editData(`/api/cart/update`,obj).then((res)=>{
//          context?.alertBox("success",res?.data?.message)
//          context?.getCartItems();
//     })

            
//   }
  const handleClickActiveTab=(ind ,name)=>{
  setProductActionInd(ind)
  setSelectedTab(name)

}
  return (
    <>
    
     <h1 className=' text-[20px] lg:text-[24px] font-[600] !mb-2 text-[#000000d0]  '>{props.item.name}</h1>
     <div className="flex flex-col sm:flex-row md:flex-row lg:flex-row items-start sm:items-center  lg:items-center gap-3">
         <span className=' text-[13px] text-gray-400 '>
          Brand : <span className='font-[500] opacity-75 text-[black] '>{props.item.brand}</span>
         </span>
            <Rating name="size-small" readOnly defaultValue={props?.item?.rating } size="small" />
         <span className=' text-[13px] cursor-pointer  ' onClick={props?.goToReviews}>Review (<span className='text-[#ff5252] font-bold'>{props?.reviewCount} </span>)</span>
         
     </div>
     <div className="flex flex-col sm:flex-row md:flex-row lg:flex-row items-start sm:items-center  lg:items-center   gap-5 !mb-0  !mt-4 ">
      <div className='flex items-center gap-3'>
 <span className="oldPrice line-through text-gray-500 font-[500] text-[18px] ">{props.item.oldPrice}</span>
          <span className="Price text-[#ff5252] font-[600]  text-[22px] ">{props.item.price}</span>
      </div>
      <div className='flex items-center gap-3'>
         <span>Available In Stock: <span className='text-[#059c05e8] font-bold text-[15px]  '>{props.item.countInStock}</span></span>
      </div>
         
           
         
        </div>
        <p className='!mt-3 !pr-10 !mb-5'>
         {props.item.description?.substr(0,100)}
          
        </p>
        {/* ram */}
        {
          props?.item?.proCatRam?.length !== 0 &&
         <div className="flex items-center gap-3 !mb-4">
          <span className='text-[16px]  text-[#000000ce] '>Ram  </span>

          <div className="flex items-center gap-1  actions "> 
            {
             props?.item?.proCatRam?.map((item,ind)=>{
              return(
                <>
                <Button
             className={`${productActionInd1 === ind ? '!bg-[#ff5252] !text-white   ': '' }
             
             `}
            //  onClick={()=>setProductActionInd1(ind)}
                onClick={()=> handleClickActiveTab(ind, item)}
             
             >
                {item}
            </Button>
                </>
                 
              )
             }) 
            }
            
          </div>

        </div>
        }
        {/* size */}
        {
          props?.item?.size?.length !==0 &&
         <div className="flex items-center gap-3 !mb-4">
          <span className='  text-[16px]  text-[#000000ce] '>Size </span>
          <div className="flex items-center gap-1  actions "> 
            {
             props?.item?.size?.map((item,ind)=>{
              return(
                 <Button
             className={`${productActionInd === ind ? '!bg-[#ff5252] !text-white   ': '' }  `}
            //  onClick={()=>setProductActionInd(ind)}
                onClick={()=> handleClickActiveTab(ind, item)}

              >

                {item}
            </Button>
              )
             }) 
            }
            
          </div>

        </div>
        }
        {/* weight */}
        {
          props?.item?.productWeight?.length !== 0 &&
         <div className="flex items-center gap-3 !mb-4">
          <span className='text-[16px]  text-[#000000ce] '>Weight </span>
          <div className="flex items-center gap-1  actions "> 
            {
             props?.item?.productWeight?.map((item,ind)=>{
              return(
                 <Button
             className={`${productActionInd2 === ind ? '!bg-[#ff5252] !text-white   ': '' }  `}
            //  onClick={()=>setProductActionInd2(ind)} 
                onClick={()=> handleClickActiveTab(ind, item)}

             
             >
                {item}
            </Button>
              )
             }) 
            }
            
          </div>

        </div>
        }
        
       
          <p className='text-[14px] !mt-4 text-[#000000ce] '  > Free Shipping (Est. Delivery Time 2-3 Days)</p>
        <div className="flex items-center !mt-4 gap-4 ">
          <div className="qtyBoxWrapper w-[70px] ">
            <div className="quantityBox flex items-center !mt-2 relative ">
      <span className=' w-full !pl-3 h-[41px] text-[15px] !p-2 border
         border-[rgba(0,0,0,0.2)] rounded-md '  > {quantity} </span>
        {/* <input type="number" className=' w-full !pl-3 h-[41px] text-[15px] !p-2 border
         border-[rgba(0,0,0,0.2)] rounded-md '  value={qtyVal}  /> */}
         <div className="counter flex items-center flex-col justify-between h-[40px] !top-0 !right-0 !z-50 absolute ">
         <Button className=' !w-[30px] !min-w-[30px] !h-[20px]  !text-[#000000ab] hover:!bg-gray-200 '
            onClick={addQty}><FaAngleUp /></Button>
         <Button className=' !w-[30px] !min-w-[30px] !h-[20px] !text-[#000000ab] hover:!bg-gray-200 '
        onClick={removeQty}><FaAngleDown /></Button>

    </div>
    
    </div>
            {/* <QuantityBox addQty={addQty} removeQty={removeQty} quantity={quantity} /> */}
          </div>
            <Button onClick={()=>addToCart(props?.item, context?.userData?._id, quantity )} className='btn-org flex gap-2 !text-[12px] !font-bold' >
               <IoCartOutline className='!text-[25px]  ' />
                {/* {
                 isLoading === true ?
                   <CircularProgress color="inherit" />
                   :
                   'Add to Cart'
                                      
                 } */}
               Add to Cart
            </Button>
               
        </div>
        
         <div className="flex items-center gap-4 !mt-8 text-[#000000c5] w-full ">
        <span className=' cursor-pointer link flex items-center gap-3 text-[13px] lg:text-[15px] font-[500] '>
           <FaRegHeart className=' text-[20px] text-[#000000dc] ' /> Add to Wishlist
        </span>
        <span className=' cursor-pointer link flex items-center gap-3 text-[13px] lg:text-[15px] font-[500] '> 
          <IoIosGitCompare className=' text-[20px] text-[#000000dc]'/>Add to Compare
        </span>

    </div>
    
    
    </>
  )
}

export default ProductContent