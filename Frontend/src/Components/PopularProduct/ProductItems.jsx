import React, { useContext, useEffect, useState } from 'react'
import './PopularProduct.css'
import { Link, useNavigate } from 'react-router-dom'
import Rating from '@mui/material/Rating';
import { FaRegHeart } from "react-icons/fa";
import { IoGitCompareOutline } from "react-icons/io5";
import { MdZoomOutMap } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa6";
import Button from '@mui/material/Button';
import { myContext } from '../../App';
import { FaMinus } from "react-icons/fa";
import { deleteData, editData, postData } from '../../utils/api';
import CircularProgress from '@mui/material/CircularProgress';
import { IoIosCloseCircleOutline } from "react-icons/io";
import { IoIosHeart } from "react-icons/io";
import { transformCloudinaryUrl } from '../../utils/api';
const ProductItems = (props) => {
  const navigate = useNavigate()
  const context = useContext(myContext)
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const [cartItem, setCartItem] = useState([])
  const [productActionInd, setProductActionInd] = useState(null)
  const [isLoading, setIsLoding] = useState(false);
  const[isShowTab, setIsShowTab] = useState(false)
  const[selectedTab, setSelectedTab] = useState(null)
   const [ IsAddedMyList,setIsAddedMyList] = useState(false)
 const addToCart= (product, userId, quantity, setIsAdded)=>{
     const productItem = {
    name:product?.name,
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
    if(userId === undefined){
context?.alertBox("error","you are not login Please login first ")
setIsAdded(false)
setIsShowTab(false)
  }
  setIsLoding(true)

    if(props?.item?.size?.length !==0 || props?.item?.proCatRam?.length !==0  || props?.item?.productWeight?.length !==0 ){
      setIsShowTab(true)
    }else{ 
      context?.addToCart(productItem,  userId, quantity, setIsAdded  )
    setIsShowTab(false)
    setIsAdded(true)
    setTimeout(()=>{
    setIsLoding(false)

    },500)
    }
      
      if(productActionInd !== null){
context?.addToCart(productItem,  userId, quantity, setIsAdded  )
    setIsShowTab(false)
    setIsAdded(true)

  }
    
    

  }

useEffect(() => {

  //  Always treat cartData as an array
  const cartItems = Array.isArray(context?.cartData) ? context.cartData : [];

  //  Use strict equality (not includes)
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
  
  const myList = context?.myList?.find(
    (list) => list?.productId === props?.item?._id
  );
  if (myList) {
    
    setIsAddedMyList(true);
  } else {
    setIsAddedMyList(false);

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

//   const removeQty = ()=>{
//  if(quantity !== 1 && quantity > 1){
//     setQuantity(quantity - 1)
//     }else{
//       setQuantity(1)
//     }
//     if(quantity === 1){
//       deleteData(`/api/cart/delete/${ cartItem[0]?._id}`).then((res)=>{
//        setIsAdded(false)
//        setIsShowTab(false)
//        setProductActionInd(null)
       
//         context?.alertBox("success",  "item delete Successfully")
//          context?.getCartItems();


//       })
//     }else{
//        const obj = {
//       _id:cartItem[0]?._id,
//       quantity:quantity - 1,
//       subTotal: props?.item?.price * (quantity -1)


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
//       subTotal: props?.item?.price * ( quantity + 1 )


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
// const handleAddToList = (item)=>{
//   console.log('addToList', item)
//    context?.handleAddToList(item);
// }

// const handleAddToList = (item)=>{
//   if( context?.userData?._id === undefined || null){
// alertBox('error',"you are not Login Please Login first")
// return false
//   }else{
// const obj = {
//   productId:item?._id,
//   userId:context?.userData?._id,
//   productTitle:item?.name,
//   images:item?.images[0],
//   rating:item?.rating,
//   price:item?.price,
//   oldPrice:item?.oldPrice,
//   brand:item?.brand,
//   discount:item?.discount,
// }
// console.log("listObj", obj)
// postData(`/api/myList/addList`,obj).then((res)=>{
//   if(res?.success === true){
//     context?.alertBox("success", 'item Successfully Add in MyList')
//     setIsAddedMyList(true);
//     context?.getMyList();
//   }else{
//     context?.alertBox("error",res?.message || 'item AlReady Add in MyList')
//   }
// })
//   }

// }


//todo:test
const removeQty = async () => {
  if (quantity > 1) {
    setQuantity(quantity - 1);

    const obj = {
      _id: cartItem[0]?._id,
      quantity: quantity - 1,
      subTotal: props?.item?.price * (quantity - 1),
    };

    try {
      await editData(`/api/cart/update`, obj);
    } catch (error) {
      console.error("Error updating cart quantity:", error);
      context?.alertBox("error", "Failed to update quantity");
    }
  } else {
    setQuantity(1);
    try {
      await deleteData(`/api/cart/delete/${cartItem[0]?._id}`);
      setIsAdded(false);
      setIsShowTab(false);
      setProductActionInd(null);
      context?.alertBox("success", "Item deleted successfully");
      context?.getCartItems();
    } catch (error) {
      console.error("Error deleting cart item:", error);
      context?.alertBox("error", "Failed to delete item");
    }
  }
};

const addQty = async () => {
  setQuantity(quantity + 1);

  const obj = {
    _id: cartItem[0]?._id,
    quantity: quantity + 1,
    subTotal: props?.item?.price * (quantity + 1),
  };

  try {
    const res = await editData(`/api/cart/update`, obj);
    context?.alertBox("success", res?.data?.message || "Quantity updated");
    context?.getCartItems();
  } catch (error) {
    console.error("Error updating cart quantity:", error);
    context?.alertBox("error", "Failed to update quantity");
  }
};

const handleAddToList = async (item) => {
  if (!context?.userData?._id) {
    alertBox("error", "You are not logged in. Please login first.");
    return false;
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
  };

  console.log("listObj", obj);

  try {
    const res = await postData(`/api/myList/addList`, obj);
    if (res?.success) {
      context?.alertBox("success", "Item successfully added to MyList");
      setIsAddedMyList(true);
      context?.getMyList();
    } else {
      context?.alertBox(
        "error",
        res?.message || "Item is already in MyList"
      );
    }
  } catch (error) {
    console.error("Error adding item to MyList:", error);
    context?.alertBox("error", "Failed to add item to MyList");
  }
};



  



return (
  <div
    className='productItems
    w-[160px] sm:w-[180px] md:w-[200px] lg:w-[230px] xl:w-[260px] 2xl:w-[280px]
    h-[310px] sm:h-[340px] md:h-[380px] lg:h-[410px] xl:h-[450px]
    relative rounded-xl shadow-md hover:shadow-lg overflow-hidden 
    !m-2 sm:!m-3 md:!m-4 border border-[rgba(0,0,0,0.1)] bg-white transition-all duration-300'
  >
    {/* ==== IMAGE WRAPPER ==== */}
    <div className="imgWrapper group w-full relative">
      <Link to={`/productDetail/${props?.item?._id}`}>
       
        <div className="img 
          !h-[140px] sm:!h-[180px] md:!h-[210px] lg:!h-[230px] xl:!h-[250px]
          overflow-hidden relative">
          <img
            className='w-full h-full object-cover rounded-md transition-all duration-500'
            src={transformCloudinaryUrl(props?.item?.images[0])}
            alt="product1"
            loading="lazy"
          />
          <img
            className='w-full h-full object-cover absolute top-0 left-0 opacity-0 
            group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 rounded-md'
            src={transformCloudinaryUrl(props?.item?.images[1])}
            alt="product1"
            loading="lazy"
          />
        </div>
      </Link>

      {/* ==== VARIANT OVERLAY ==== */}
      {isShowTab && (
        <div className="flex flex-wrap items-center justify-center absolute top-0 left-0 w-full h-full 
          bg-[rgba(0,0,0,0.7)] z-[60] !p-3 gap-2">
          <Button
            onClick={() => setIsShowTab(false)}
            className='!absolute !top-[5px] !right-[5px] !z-90 !w-[40px] sm:!w-[45px] md:!w-[50px] !h-[40px] sm:!h-[45px] md:!h-[50px] !rounded-full'>
            <IoIosCloseCircleOutline className='text-white text-[28px] sm:text-[32px] md:text-[35px]' />
          </Button>

          {/* Dynamic Options */}
          {[...(props?.item?.size || []), ...(props?.item?.proCatRam || []), ...(props?.item?.productWeight || [])].map((item, ind) => (
            <span
              key={ind}
              onClick={() => handleClickActiveTab(ind, item)}
              className={`flex items-center justify-center
              !p-1 sm:!p-[4px] bg-[rgba(255,255,255,0.8)] text-[12px] sm:text-[13px] md:text-[14px]
              w-[28px] sm:w-[35px] md:w-[40px] h-[28px] sm:h-[35px] md:h-[40px] rounded-md cursor-pointer hover:bg-white
              ${productActionInd === ind ? '!bg-[#ff5252] !text-white' : ''}`}>
              {item}
            </span>
          ))}
        </div>
      )}

      {/* ==== DISCOUNT TAG ==== */}
      <span className='absolute top-[8px] left-[8px] z-50 bg-[#ff5252] text-white rounded-md 
        !px-2 !py-[2px] text-[10px] sm:text-[11px] md:text-[12px]'>
        {props?.item.discount}
      </span>

      {/* ==== ACTION BUTTONS ==== */}
      
      <div
  className="
    actions absolute top-[-200px] right-[5px] z-50 flex flex-col items-center 
    gap-2 w-[40px] sm:w-[45px] md:w-[50px]
    transition-all duration-700 transform 
    group-hover:top-[10px] group-hover:opacity-100 
    opacity-0 pointer-events-none group-hover:pointer-events-auto
  "
>
  {/* View Button */}
  <Button
    onClick={() => context.handleOpenProDetail(true, props?.item)}
    className="
      !min-w-0 !p-0
      flex items-center justify-center
      !w-[35px] sm:!w-[40px] md:!w-[45px]
      !h-[35px] sm:!h-[40px] md:!h-[45px]
      !bg-white !text-black
      hover:!bg-[#ff5252] hover:!text-white
      !rounded-full shadow-md
      transition-all duration-300
    "
  >
    <MdZoomOutMap className="text-[16px] sm:text-[18px] md:text-[20px]" />
  </Button>

  {/* Wishlist Button */}
  <Button
    onClick={() => handleAddToList(props?.item)}
    className="
      !min-w-0 !p-0
      flex items-center justify-center
      !w-[35px] sm:!w-[40px] md:!w-[45px]
      !h-[35px] sm:!h-[40px] md:!h-[45px]
      !bg-white !text-black
      hover:!bg-[#ff5252] hover:!text-white
      !rounded-full shadow-md
      transition-all duration-300
    "
  >
    {IsAddedMyList ? (
      <IoIosHeart className="!text-[#ff5252] hover:!text-white text-[16px] sm:text-[18px] md:text-[20px]" />
    ) : (
      <FaRegHeart className="text-[16px] sm:text-[18px] md:text-[20px]" />
    )}
  </Button>

  {/* Compare Button */}
  <Button
    className="
      !min-w-0 !p-0
      flex items-center justify-center
      !w-[35px] sm:!w-[40px] md:!w-[45px]
      !h-[35px] sm:!h-[40px] md:!h-[45px]
      !bg-white !text-black
      hover:!bg-[#ff5252] hover:!text-white
      !rounded-full shadow-md
      transition-all duration-300
    "
  >
    <IoGitCompareOutline className="text-[16px] sm:text-[18px] md:text-[20px]" />
  </Button>
</div>

    </div>

    {/* ==== INFO SECTION ==== */}
    <div className="info !p-2 sm:!p-3 md:!p-4 bg-[rgba(247,247,247)]">
      <h6 className='capitalize text-[11px] sm:text-[12px] md:text-[13px] text-gray-500 font-semibold'>
        <Link to={`productDetail/${props?.item?._id}`}>{props?.item.brand}</Link>
      </h6>

      <h3 className='!mt-[3px] text-[13px] sm:text-[14px] md:text-[15px] font-semibold !mb-1 text-[rgba(0,0,0,0.8)]'>
        <Link to={`productDetail/${props?.item?._id}`}>
          {props?.item.name?.substr(0, 18) + '...'}
        </Link>
      </h3>

      <Rating
        name="size-small"
        readOnly
        defaultValue={props?.item.rating}
        size={context?.windowWidth < 992 ? 'small' : 'medium' }
      />

      <div className="flex items-center gap-3 mt-[4px]">
        <span className="line-through text-gray-500 font-medium text-[12px] sm:text-[13px] md:text-[14px]">
          {props?.item.oldPrice}
        </span>
        <span className="text-[#ff5252] font-semibold text-[12px] sm:text-[13px] md:text-[14px]">
          {props?.item.price}
        </span>
      </div>

      {/* ==== ADD TO CART BUTTON ==== */}
      <div className="!mt-1 flex items-center justify-center w-full">
        {!isAdded ? (
            //  className='btn-org2 flex items-center justify-center gap-2
            // text-[9px] sm:text-[11px] md:text-[14px]
            // !py-[4px] sm:!py-[5px] md:!py-[7px] w-full rounded-full transition-all'
          <Button
            onClick={() => addToCart(props?.item, context?.userData?._id, quantity)}
            className='flex items-center justify-center gap-2 w-full bg-[rgba(247,247,247,247)]   !border !border-[#ff5252] !text-[#ff5252]
            font-[500] !text-[13px]  !mt-1 !px-2 !py-2
             hover:!bg-black    hover:!text-white hover:!font-500 hover:!text-[13px] hover:!border hover:!border-black hover:!mt-1 hover:!px-2 hover:!py-2 '
         >
            <IoCartOutline className='text-[22px] sm:text-[18px] md:text-[20px]' />
            Add to Cart
          </Button>
        ) : (
          <div className=" !mt-3 flex  items-center justify-between rounded-full border w-full border-[rgba(0,0,0,0.1)] overflow-hidden  ">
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
        )}
      </div>
    </div>
  </div>
)


}

export default ProductItems