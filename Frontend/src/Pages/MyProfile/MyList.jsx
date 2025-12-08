// import React from 'react';
// import { FaUserCircle, FaMapMarkerAlt, FaHeart, FaClipboardList, FaSignOutAlt, FaStar } from 'react-icons/fa';
// import { AiOutlineClose } from 'react-icons/ai';
// import { deleteData } from '../../utils/api';

// const productsData = [
//   {
//     id: 1,
//     // Note: In a real app, replace these with actual image URLs
//     image: 'https://via.placeholder.com/100x128/9C27B0/FFFFFF?text=Kurta', 
//     brand: 'fitDiva',
//     name: 'mandarin collar printed anarkali kurta...',
//     rating: 4,
//     price: 785,
//     originalPrice: 899,
//     discount: '8% OFF'
//   },
//   {
//     id: 2,
//     image: 'https://via.placeholder.com/100x128/4CAF50/FFFFFF?text=Shirt', 
//     brand: 'CLAFOUTIS',
//     name: 'Men Opaque Casual Shirt...',
//     rating: 5,
//     price: 1450,
//     originalPrice: 1650,
//     discount: '10% OFF'
//   }
// ];

// const ListItem = ({ product }) => {
   


//   // In a real application, this would dispatch an action or call an API to remove the item
//   const handleRemove = () => {
//     console.log(`Removing product ID: ${product.id}`);
//     alert(`Item removed: ${product.name}`);
//   };

//   return (
//     <div className="flex items-start border-b border-gray-100 !py-4 last:border-b-0">
//       {/* Product Image */}
//       <img
//         src={product.image}
//         alt={product.name}
//         className="w-24 h-32 object-cover !mr-4 rounded-sm shadow-sm"
//       />

//       {/* Product Details */}
//       <div className="flex-1 min-w-0">
//         <p className="text-sm text-gray-500 font-medium uppercase">{product.brand}</p>
//         <p className="text-lg font-semibold text-gray-800 truncate">{product.name}</p>
//         <StarRating rating={product.rating} />
        
//         {/* Pricing */}
//         <div className="!mt-2 flex items-center !space-x-3">
//           <p className="text-xl font-bold text-gray-800">₹{product.price}</p>
//           <p className="text-sm text-gray-500 line-through">₹{product.originalPrice}</p>
//           <p className="text-sm font-semibold text-red-600">{product.discount}</p>
//         </div>
//       </div>

//       {/* Remove Button (X) */}
//       <button
//         onClick={handleRemove}
//         className="p-1 text-gray-400 hover:text-red-600 transition-colors"
//         aria-label={`Remove ${product.name}`}
//       >
//         <AiOutlineClose className="w-5 h-5" />
//       </button>
//     </div>
//   );
// };

// // --- Main Component ---
// function MyList() {
//      const handleRemove = (id) => {
//    deleteData(`/api/myList/${id}`).then((res)=>{
    
//    })
//   };
//   const productCount = productsData.length;

//   return (
//     <div className="flex justify-center !p-8 min-h-screen bg-gray-50">
//       <div className="flex w-full max-w-6xl">

//         <div className="flex-1 min-w-0 bg-white shadow-xl rounded-r-lg border-t border-r border-b border-gray-200 !p-6 sm:!p-8 ">
          
//           {/* Header */}
//           <h1 className="text-2xl font-semibold !mb-1 text-gray-800">My List</h1>
//           <p className="text-gray-600 border-b border-gray-200 !pb-4 !mb-4">
//             There are <b className="text-red-600">{productCount}</b> products in your My List
//           </p>

//           {/* Product List */}

          
//           <div className="divide-y divide-gray-100 overflow-y-scroll h-85">
//      {
//         context?.myList?.length !== 0 &&  context?.myList?.map((product, ind)=>{
//         <div key={ind} className="flex items-start border-b border-gray-100 !py-4 last:border-b-0">
//       {/* Product Image */}
//       <img
//         src={product.images}
//         alt={product.productTitle}
//         className="w-24 h-32 object-cover !mr-4 rounded-sm shadow-sm"
//       />

//       {/* Product Details */}
//       <div className="flex-1 min-w-0">
//         <p className="text-sm text-gray-500 font-medium uppercase">{product.brand}</p>
//         <p className="text-lg font-semibold text-gray-800 truncate">{product.productTitle}</p>
//         {/* <StarRating rating={product.rating} /> */}
        
//         {/* Pricing */}
//         <div className="!mt-2 flex items-center !space-x-3">
//           <p className="text-xl font-bold text-gray-800">₹{product.price}</p>
//           <p className="text-sm text-gray-500 line-through">₹{product.oldPrice}</p>
//           <p className="text-sm font-semibold text-red-600">{product.discount}</p>
//         </div>
//       </div>

//       {/* Remove Button (X) */}
//       <button
//         onClick={()=> handleRemove(product?.productId)}
//         className="p-1 text-gray-400 hover:text-red-600 transition-colors"
//         aria-label={`Remove ${product.productTitle}`}
//       >
//         <AiOutlineClose className="w-5 h-5" />
//       </button>
//     </div>  
//             })
//           }

   
           
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }
// export default MyList;



import React, { useContext } from 'react'
import { FaUserCircle, FaMapMarkerAlt, FaHeart, FaClipboardList, FaSignOutAlt, FaStar } from 'react-icons/fa';
import { AiOutlineClose } from 'react-icons/ai';
import { myContext } from '../../App';
import { deleteData, getData } from '../../utils/api';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
const MyList = () => {
  const context = useContext(myContext) 
 const handleRemove = async (id) => {
  try {
    await deleteData(`/api/myList/${id}`).then((res)=>{
    context?.getMyList()
   })
  } catch (error) {
    console.error(`error in my List ${error}`)
  }
  
  };
  // const addToCart = (id)=>{
  //   getData(`/api/product/${id}`).then((res)=>{
  //     console.log("addtocart", res?.product)
  //   })
  // }

  //  return (
  //   <>  
  //    <div className="flex justify-center  min-h-screen">
  //     <div className="flex w-[60vw] max-w-6xl">

        
 
  //       {/* 2. Main Content Area (My List) */}
  //       <div className="flex-1 min-w-0 bg-white shadow-xl rounded-r-lg border-t border-r border-b border-gray-200   sm:!p-8 ">
          
  //         {/* Header */}
  //         <h1 className="text-2xl font-semibold !mb-1 text-gray-800">My List</h1>
  //         <p className="text-gray-600 border-b border-gray-200 !pb-4 !mb-4">
  //           There are <b className="text-red-600">{context?.myList?.length}</b> products in your  List
  //         </p>

  //         {/* Product List */}
  //         <div className="divide-y    divide-gray-100 overflow-y-scroll  h-85">

  //           {
  //             context?.myList?.length !==0 ?
              
  //       context?.myList?.length !== 0 &&  context?.myList?.map((product, ind)=>{
  //         return(
  //            <div key={ind} className="flex items-start border-b border-gray-100 !py-4 last:border-b-0">
  //     {/* Product Image */}
  //     <img
  //       src={product.images}
  //       alt={product.productTitle}
  //       className="w-24 h-32 object-cover !mr-4 rounded-sm shadow-sm"
  //     />

  //     {/* Product Details */}
  //     <div className="flex-1 min-w-0 ">
  //       <p className="text-sm text-gray-500 font-medium uppercase">{product.brand}</p>
  //       <p className="text-lg font-semibold text-gray-800 truncate">{product.productTitle}</p>
  //       {/* <StarRating rating={product.rating} /> */}
        
  //       {/* Pricing */}
  //       <div className="!mt-2 flex items-center !space-x-3">
  //         <p className="text-xl font-bold text-gray-800">₹{product.price}</p>
  //         <p className="text-sm text-gray-500 line-through">₹{product.oldPrice}</p>
  //         <p className="text-sm font-semibold text-red-600">{product.discount}</p>
  //       </div>
  //       {/* <button
  //       onClick={()=> addToCart(product?.productId)}
  //       className="btn-org !ms-4 !p-1 !mb-4"
  //       aria-label={`Remove ${product.productTitle}`}
  //     >
  //       Add To Cart
  //     </button> */}
  //     </div>

  //     {/* Remove Button (X) */}
  //     <button
  //       onClick={()=> handleRemove(product?._id)}
  //       className="p-1 text-gray-400 hover:text-red-600 transition-colors"
  //       aria-label={`Remove ${product.productTitle}`}
  //     >
  //       <AiOutlineClose className="w-5 h-5" />
  //     </button>
  //   </div> 

  //         )
        
  //           })
          
  //         :
  //          <div className=' !pt-10 flex items-center justify-center flex-col'>
  //                 <img src="/mylistempty.png" 
  //                 alt=""
  //                 className='w-[150px] '
  //                 />
  //                 <h3 className='font-600  font-sans !pt-2'>Your List is Currently Empty</h3>
  //                 <Link to='/'> 
  //                 <Button
  //                  onClick={context.toggleCartPannel(false)}
  //                 className='btn-org btn-sm'>Continue Shopping</Button> </Link>
  //               </div>


  //           }
      
            
  //         </div>
  //       </div>

  //     </div>
  //   </div>
  //    </>
  // );



  return (
  <>
    <div className="flex justify-center min-h-screen bg-gray-50">
      <div className="flex flex-col lg:flex-row w-full max-w-6xl !px-3 sm:!px-6 lg:!px-0">
        
        {/* Main Content Area (My List) */}
        <div className="flex-1 bg-white shadow-xl rounded-lg border border-gray-200 !p-4 sm:!p-6 lg:!p-8">
          
          {/* Header */}
          <h1 className="text-xl sm:text-2xl font-semibold !mb-1 text-gray-800 text-center sm:text-left">
            My List
          </h1>
          <p className="text-gray-600 border-b border-gray-200 !pb-3 !mb-4 text-center sm:text-left text-sm sm:text-base">
            There are{" "}
            <b className="text-red-600">{context?.myList?.length}</b> products in your List
          </p>

          {/* Product List */}
          <div className="divide-y divide-gray-100 overflow-y-auto h-[65vh] sm:h-[70vh] !px-1 sm:!px-0">
            {context?.myList?.length !== 0 ? (
              context?.myList?.map((product, ind) => (
                <div
                  key={ind}
                  className="flex flex-col sm:flex-row sm:items-start gap-4 border-b border-gray-100 py-4 last:border-b-0"
                >
                  {/* Product Image */}
                  <img
                    src={product.images}
                    alt={product.productTitle}
                    className="w-full sm:w-24 sm:h-32 h-[220px] object-cover rounded-md shadow-sm"
                  />

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-500 font-medium uppercase">
                      {product.brand}
                    </p>
                    <p className="text-lg font-semibold text-gray-800 truncate">
                      {product.productTitle}
                    </p>

                    {/* Pricing */}
                    <div className="!mt-2 flex items-center flex-wrap gap-2 sm:gap-3">
                      <p className="text-lg sm:text-xl font-bold text-gray-800">
                        ₹{product.price}
                      </p>
                      <p className="text-sm text-gray-500 line-through">
                        ₹{product.oldPrice}
                      </p>
                      <p className="text-sm font-semibold text-red-600">
                        {product.discount}
                      </p>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <div className="flex justify-end   sm:justify-start">
                    <button
                      onClick={() => handleRemove(product?._id)}
                      className="!p-1 text-gray-400 hover:text-red-600 transition-colors"
                      aria-label={`Remove ${product.productTitle}`}
                    >
                      <AiOutlineClose className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="!pt-7 flex items-center justify-center flex-col">
                <img
                  src="/mylistempty.png"
                  alt="Empty List"
                  className="w-[120px] sm:w-[150px]"
                />
                <h3 className="font-semibold font-sans !pt-2 text-gray-700 text-center">
                  Your List is Currently Empty
                </h3>
                <Link to="/" className="!mt-3">
                  <Button
                    onClick={() => context.toggleCartPannel(false)}
                    className="btn-org btn-sm"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  </>
);

}

export default MyList ;