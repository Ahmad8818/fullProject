// import React, { useContext, useState } from 'react'
// import './ProductView.css'
// import { Link } from 'react-router-dom'
// import Rating from '@mui/material/Rating';
// import { FaRegHeart } from "react-icons/fa";
// import { IoGitCompareOutline } from "react-icons/io5";
// import { MdZoomOutMap } from "react-icons/md";
// import { IoCartOutline } from "react-icons/io5";
// import Button from '@mui/material/Button';
// import { myContext } from '../../App';
// import { IoIosCloseCircleOutline, IoIosHeart } from "react-icons/io";
// import { postData } from '../../utils/api';

// // produvt view.jsx is ka name ye ha orignal
// const ProductItemView = (props) => {
//     const context = useContext(myContext);
//     const [quantity, setQuantity] = useState(1)
//     const[selectedTab, setSelectedTab] = useState(null)
//     const [isAdded, setIsAdded] = useState(false)
//     const[isShowTab, setIsShowTab] = useState(false)
//     const [isLoading, setIsLoding] = useState(false);
//     const [ IsAddedMyList,setIsAddedMyList] = useState(false)
    
    
    
    
//    const addToCart= (product, userId, quantity, setIsAdded)=>{
//      const productItem = {
//     name:product?.name,
//     images:product?.images[0],
//     rating:product?.rating,
//     price:product?.price,
//     quantity:quantity ,
//     subTotal:parseInt(product?.price * quantity),
//     productId:product?._id,
//     countInStock:product?.countInStock,
//     userId:userId,
//     brand:product?.brand,
//     oldPrice:product?.oldPrice,
//     size:props?.item?.size?.length !== 0 ? selectedTab : '',
//     weight:props?.item?.productWeight?.length !== 0 ? selectedTab : '',
//     ram:props?.item?.proCatRam?.length !== 0 ? selectedTab : '',
//     discount:product?.discount,
//      }
//     if(userId === undefined){
// context?.alertBox("error","you are not login Please login first ")
// setIsAdded(false)
// setIsShowTab(false)
//   }
//   setIsLoding(true)

//     if(props?.item?.size?.length !==0 || props?.item?.proCatRam?.length !==0  || props?.item?.productWeight?.length !==0 ){
//       setIsShowTab(true)
//     }else{ 
//       context?.addToCart(productItem,  userId, quantity, setIsAdded  )
//     setIsShowTab(false)
//     setIsAdded(true)
//     setTimeout(()=>{
//     setIsLoding(false)

//     },500)
//     }
      
//       if(productActionInd !== null){
// context?.addToCart(productItem,  userId, quantity, setIsAdded  )
//     setIsShowTab(false)
//     setIsAdded(true)

//   }
    
    

//   }

//   const handleAddToList = async (item) => {
//     if (!context?.userData?._id) {
//       alertBox("error", "You are not logged in. Please login first.");
//       return false;
//     }
  
//     const obj = {
//       productId: item?._id,
//       userId: context?.userData?._id,
//       productTitle: item?.name,
//       images: item?.images[0],
//       rating: item?.rating,
//       price: item?.price,
//       oldPrice: item?.oldPrice,
//       brand: item?.brand,
//       discount: item?.discount,
//     };
  
//     console.log("listObj", obj);
  
//     try {
//       const res = await postData(`/api/myList/addList`, obj);
//       if (res?.success) {
//         context?.alertBox("success", "Item successfully added to MyList");
//         setIsAddedMyList(true);
//         context?.getMyList();
//       } else {
//         context?.alertBox(
//           "error",
//           res?.message || "Item is already in MyList"
//         );
//       }
//     } catch (error) {
//       console.error("Error adding item to MyList:", error);
//       context?.alertBox("error", "Failed to add item to MyList");
//     }
//   };
//   return (
//     <div className='productItems w-full  relative rounded-md shadow-lg bg-[rgba(247,247,247)] hover:shadow-gray-300 
//     overflow-hidden !m-4 border-1 border-[rgba(0,0,0,0.1)] flex items-center   flex-col lg:flex-row '>

//       <div className="imgWrapper group w-full lg:w-[25%]  relative !overflow-hidden  ">
//         <Link to={`/productDetail/${props?.item?._id}`}>
//         <div className="img  h-[290px] lg:!h-[290px]  w-full lg:w-[250px] !overflow-hidden !ms-2 !rounded-md relative   " >
//         <img className='!rounded-md   ' 
//          src={props?.item?.images[0]} alt="product1"  />
//         <img className='!rounded-md  !overflow-hidden !absolute top-0 left-0 
//          opacity-0 group-hover:opacity-100 transition-all duration-800  group-hover:scale-105    '
//           src={props?.item?.images[1]} alt="product2"  />

//         </div>
//        </Link>
//         {/* ==== VARIANT OVERLAY ==== */}
//       {isShowTab && (
//         <div className="flex flex-wrap items-center justify-center absolute top-0 left-0 w-full h-full 
//           bg-[rgba(0,0,0,0.7)] z-[60] !p-3 gap-2">
//           <Button
//             onClick={() => setIsShowTab(false)}
//             className='!absolute !top-[5px] !right-[5px] !z-90 !w-[40px] sm:!w-[45px] md:!w-[50px] !h-[40px] sm:!h-[45px] md:!h-[50px] !rounded-full'>
//             <IoIosCloseCircleOutline className='text-white text-[28px] sm:text-[32px] md:text-[35px]' />
//           </Button>

//           {/* Dynamic Options */}
//           {[...(props?.item?.size || []), ...(props?.item?.proCatRam || []), ...(props?.item?.productWeight || [])].map((item, ind) => (
//             <span
//               key={ind}
//               onClick={() => handleClickActiveTab(ind, item)}
//               className={`flex items-center justify-center
//               !p-1 sm:!p-[4px] bg-[rgba(255,255,255,0.8)] text-[12px] sm:text-[13px] md:text-[14px]
//               w-[28px] sm:w-[35px] md:w-[40px] h-[28px] sm:h-[35px] md:h-[40px] rounded-md cursor-pointer hover:bg-white
//               ${productActionInd === ind ? '!bg-[#ff5252] !text-white' : ''}`}>
//               {item}
//             </span>
//           ))}
//         </div>
//       )}
//         <span className='flex items-center absolute top-[10px] left-[10px] z-50 bg-[#ff5252] text-white rounded-lg !p-1 !text-[12px] '>{props?.item.discount}</span>
     
//       <div className="actions !py-4 !absolute top-[-200px] right-[5px] !z-50 flex flex-col items-center 
//           gap-2 w-[50px] transition-all duration-800 transform   group-hover:top-[15px]
//              group-hover:opacity-100  opacity-0 pointer-events-none group-hover:pointer-events-auto    ">
//            <Button className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'>
//               <MdZoomOutMap onClick={()=>context. setOpenProductDetailModal(true)} className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
//             </Button>
//            <Button 
//            onClick={() => handleAddToList(props?.item)}
//            className='  !w-[35px] !h-[35px] !min-w-[35px] !bg-white !text-black hover:!bg-[#ff5252] hover:text-white !rounded-full  group '>
//                {IsAddedMyList ? (
//                     <IoIosHeart className="!text-[#ff5252] hover:!text-white text-[16px] sm:text-[18px] md:text-[20px]" />
//                   ) : (
//                     <FaRegHeart className="text-[16px] sm:text-[18px] md:text-[20px]" />
//                   )}
//               {/* <FaRegHeart className=' text-[18px] !text-black hover:!text-white  group-hover:text-white' /> */}
//             </Button>
//             <Button  className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'>
//               <IoGitCompareOutline className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
//             </Button>
            
//           </div>
//       </div>
//       <div className=" w-full lg:w-[75%] info !p-3 !py-4 !px-3 lg:!px-6 bg-[rgba(247,247,247)]  ">
//         <h6 className='!capitalize text-[13px] text-gray-500 font-[600] '><Link to={`productDetail/${props?.item?._id}`} className='link transition-all' >{props?.item.brand || "No Brand"}</Link></h6>
//         <h3 className=' title  !mt-4 text-[20px] font-[500] !mb-3 text-[rgba(0,0,0,0.85)] ' ><Link to={`productDetail/${props?.item?._id}`} className='link transition-all' >{props?.item.name?.substr(0,20) +'...'} </Link></h3>
//         <p className=' !mb-5 text-[14px]  '>
//         {
//           props?.item?.description?.substr(0,200)
//         }
//         </p>
//         <Rating name="size-small" readOnly defaultValue={props?.item.rating} size="small" />
//         <div className="flex items-center gap-4 !mt-0 ">
//           <span className="oldPrice line-through text-gray-500 font-[500] text-[15px] ">{props?.item.oldPrice}</span>
//           <span className="Price text-[#ff5252] font-[600]  text-[18px] ">{props?.item.price}</span>

         
//         </div>
//         <div className="btn !mt-1 !mb-4">
//             <Button 
//             onClick={() => addToCart(props?.item, context?.userData?._id, quantity)}
//             className='btn-org2 flex gap-2'> <IoCartOutline className='text-[24px]  ' />Add to Cart</Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ProductItemView




import React, { useContext, useEffect, useState } from 'react'
import './ProductView.css'
import { Link } from 'react-router-dom'
import Rating from '@mui/material/Rating'
import Button from '@mui/material/Button'

import { FaRegHeart, FaMinus } from "react-icons/fa"
import { IoGitCompareOutline, IoCartOutline } from "react-icons/io5"
import { MdZoomOutMap } from "react-icons/md"
import { FaPlus } from "react-icons/fa6"
import { IoIosCloseCircleOutline, IoIosHeart } from "react-icons/io"

import { myContext } from '../../App'
import { deleteData, editData, postData } from '../../utils/api'

const ProductItemView = (props) => {
  const context = useContext(myContext)

  /* ===================== STATES ===================== */
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const [cartItem, setCartItem] = useState([])

  const [isShowTab, setIsShowTab] = useState(false)
  const [selectedTab, setSelectedTab] = useState(null)
  const [productActionInd, setProductActionInd] = useState(null)

  const [IsAddedMyList, setIsAddedMyList] = useState(false)

  /* ===================== ADD TO CART ===================== */
  const addToCart = (product, userId, quantity) => {
    const productItem = {
      name: product?.name,
      images: product?.images[0],
      rating: product?.rating,
      price: product?.price,
      quantity,
      subTotal: product?.price * quantity,
      productId: product?._id,
      countInStock: product?.countInStock,
      userId,
      brand: product?.brand,
      oldPrice: product?.oldPrice,
      discount: product?.discount,
      size: props?.item?.size?.length ? selectedTab : '',
      weight: props?.item?.productWeight?.length ? selectedTab : '',
      ram: props?.item?.proCatRam?.length ? selectedTab : '',
    }

    if (!userId) {
      context?.alertBox("error", "You are not login. Please login first")
      setIsAdded(false)
      setIsShowTab(false)
      return
    }

    if (
      props?.item?.size?.length ||
      props?.item?.proCatRam?.length ||
      props?.item?.productWeight?.length
    ) {
      setIsShowTab(true)
    } else {
      context?.addToCart(productItem, userId, quantity, setIsAdded)
      setIsAdded(true)
      setIsShowTab(false)
    }

    if (productActionInd !== null) {
      context?.addToCart(productItem, userId, quantity, setIsAdded)
      setIsAdded(true)
      setIsShowTab(false)
    }
  }

  /* ===================== VARIANT ===================== */
  const handleClickActiveTab = (ind, name) => {
    setProductActionInd(ind)
    setSelectedTab(name)
  }

  /* ===================== CART QUANTITY ===================== */
  const removeQty = async () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
      await editData(`/api/cart/update`, {
        _id: cartItem[0]?._id,
        quantity: quantity - 1,
        subTotal: props?.item?.price * (quantity - 1),
      })
    } else {
      await deleteData(`/api/cart/delete/${cartItem[0]?._id}`)
      setIsAdded(false)
      setIsShowTab(false)
      setProductActionInd(null)
      setQuantity(1)
      context?.getCartItems()
      context?.alertBox("success", "Item deleted successfully")
    }
  }

  const addQty = async () => {
    setQuantity(quantity + 1)
    await editData(`/api/cart/update`, {
      _id: cartItem[0]?._id,
      quantity: quantity + 1,
      subTotal: props?.item?.price * (quantity + 1),
    })
    context?.getCartItems()
  }

  /* ===================== WISHLIST ===================== */
  const handleAddToList = async (item) => {
    if (!context?.userData?._id) {
      context?.alertBox("error", "Please login first")
      return
    }

    const obj = {
      productId: item?._id,
      userId: context?.userData?._id,
      productTitle: item?.name,
      images: item?.images[0],
      rating: item?.rating,
      price: item?.price,
      oldPrice: item?.oldPrice,
      brand: item?.brand,
      discount: item?.discount,
    }

    const res = await postData(`/api/myList/addList`, obj)
    if (res?.success) {
      setIsAddedMyList(true)
      context?.getMyList()
      context?.alertBox("success", "Item added to wishlist")
    } else {
      context?.alertBox("error", res?.message || "Already in wishlist")
    }
  }

  /* ===================== SYNC CART & WISHLIST ===================== */
  useEffect(() => {
    const cartItems = Array.isArray(context?.cartData) ? context.cartData : []
    const item = cartItems.find(
      (cartItem) => cartItem?.productId === props?.item?._id
    )

    if (item) {
      setIsAdded(true)
      setQuantity(item.quantity)
      setCartItem([item])
    } else {
      setIsAdded(false)
      setQuantity(1)
      setCartItem([])
    }

    const myListItem = context?.myList?.find(
      (list) => list?.productId === props?.item?._id
    )
    setIsAddedMyList(!!myListItem)
  }, [context?.cartData, context?.myList, props?.item?._id])

  /* ===================== UI (UNCHANGED) ===================== */
  return (
    <div className='!productItems w-full relative rounded-md shadow-lg bg-[rgba(247,247,247)] hover:shadow-gray-300 
    overflow-hidden !m-4 border-1 border-[rgba(0,0,0,0.1)] flex items-center flex-col lg:flex-row'>

      {/* IMAGE */}

      <div className="!imgWrapper group w-full lg:w-[25%] relative !overflow-hidden">
        <Link to={`/productDetail/${props?.item?._id}`}>
          <div className="img h-[290px] lg:!h-[290px] w-full lg:w-[250px] !overflow-hidden !ms-2 !rounded-md relative">
            <img className='!rounded-md' src={props?.item?.images[0]} alt="" />
            <img className='!absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-all duration-800 group-hover:scale-105'
              src={props?.item?.images[1]} alt="" />
          </div>
        </Link>

        {/* VARIANT OVERLAY */}
        {isShowTab && (
          <div className="flex flex-wrap items-center justify-center absolute top-0 left-0 w-full h-full 
          bg-[rgba(0,0,0,0.7)] z-[60] !p-3 gap-2">
            <Button
              onClick={() => setIsShowTab(false)}
              className='!absolute !top-[5px] !right-[5px]'>
              <IoIosCloseCircleOutline className='text-white text-[30px]' />
            </Button>

            {[...(props?.item?.size || []), ...(props?.item?.proCatRam || []), ...(props?.item?.productWeight || [])]
              .map((item, ind) => (
                <span
                  key={ind}
                  onClick={() => handleClickActiveTab(ind, item)}
                  className={`w-[40px] h-[40px] flex items-center justify-center rounded-md cursor-pointer
                  ${productActionInd === ind ? 'bg-[#ff5252] text-white' : 'bg-white'}`}>
                  {item}
                </span>
              ))}
          </div>
        )}

        <span className='absolute top-[10px] left-[10px] z-50 bg-[#ff5252] text-white rounded-lg !p-1 !text-[12px]'>
          {props?.item.discount}
        </span>

        {/* ACTION BUTTONS */}
        <div className="!actions !absolute top-[-200px] right-[5px] !z-50 flex flex-col gap-2 
        transition-all duration-800 group-hover:top-[15px] opacity-0 group-hover:opacity-100">
          <Button
          className= ' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'
          onClick={() => context.handleOpenProDetail(true, props?.item)}>
            <MdZoomOutMap
            className='text-[18px] !text-black hover:!text-white group-hover:text-white '
            />
          </Button>
          <Button
          className='  !w-[35px] !h-[35px] !min-w-[35px] !bg-white !text-black hover:!bg-[#ff5252] hover:text-white !rounded-full  group '
          onClick={() => handleAddToList(props?.item)}>
            {IsAddedMyList ? <IoIosHeart
            className="!text-[#ff5252] hover:!text-white text-[16px] sm:text-[18px] md:text-[20px]" /> 
             :
             <FaRegHeart className="text-[16px] sm:text-[18px] md:text-[20px]" />}
          </Button>
          <Button

          className=' group !w-[35px] !h-[35px] !min-w-[35px] !bg-white text-black hover:!bg-[#ff5252] hover:text-white !rounded-full'
          >
            <IoGitCompareOutline 
            className='text-[18px] !text-black hover:!text-white group-hover:text-white ' />
          </Button>
        </div>
      </div>

      {/* INFO */}
      <div className="w-full lg:w-[75%] !info !p-3 lg:!px-6">
        <h6><Link to={`/productDetail/${props?.item?._id}`}>{props?.item.brand}</Link></h6>
        <h3><Link to={`/productDetail/${props?.item?._id}`}>{props?.item.name}</Link></h3>
        <p>{props?.item?.description?.substr(0, 200)}</p>
        <Rating readOnly value={props?.item.rating} size="small" />

        <div className="flex gap-4">
          <span className="line-through">{props?.item.oldPrice}</span>
          <span className="text-[#ff5252]">{props?.item.price}</span>
        </div>

        {!isAdded ? (
          <Button 
          className='btn-org2 flex gap-2'  
          onClick={() => addToCart(props?.item, context?.userData?._id, quantity)}>
            <IoCartOutline className='text-[24px] '/> Add to Cart
          </Button>
        ) : (
          <div className=" !mt-3 flex  items-center justify-between rounded-full border w-40 border-[rgba(0,0,0,0.1)] overflow-hidden  ">
                      <Button
                        className='!min-w-[30px] sm:!min-w-[35px] md:!min-w-[40px] 
                        !h-[28px] sm:!h-[30px] md:!h-[32px] !bg-[#f1f1f1] !rounded-none'
                        onClick={removeQty}>
                        <FaMinus className='!text-[red] text-[12px] sm:text-[13px] md:text-[14px]' />
                      </Button>
                      <span className='text-[12px] sm:text-[13px] md:text-[14px]'>{quantity}</span>
                      <Button
                        className='!min-w-[30px] sm:!min-w-[35px] md:!min-w-[40px] 
                        !h-[28px] sm:!h-[30px] md:!h-[32px] !bg-[#ff5252] !rounded-none'
                        onClick={addQty}>
                        <FaPlus className='text-white text-[12px] sm:text-[13px] md:text-[14px]' />
                      </Button>
                    </div>
          // <div className="flex items-center gap-2">
          //   <Button onClick={removeQty}><FaMinus /></Button>
          //   <span>{quantity}</span>
          //   <Button onClick={addQty}><FaPlus /></Button>
          // </div>
        )}
      </div>
    </div>
  )
}

export default ProductItemView

