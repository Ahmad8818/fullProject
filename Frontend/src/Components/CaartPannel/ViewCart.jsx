
// import React, { useContext, useEffect, useState } from 'react';
// import { MdClose } from 'react-icons/md';
// import { Select, MenuItem } from '@mui/material';
// import { HiOutlineShoppingBag } from 'react-icons/hi';
// import { myContext } from '../../App';
// import Rating from '@mui/material/Rating';
// import { deleteData, editData, getData } from '../../utils/api';

// const ViewCart = (props) => {
//   const context = useContext(myContext);
// const [proData, setProData] = useState([])

//   const removeItem = async (id) => {
//     const res = await deleteData(`/api/cart/delete/${id}`);
//     context?.alertBox("success", res?.message);
//     context?.getCartItems();
//   };
//   //  Update item in cart (quantity, size, ram, weight)
//   const handleUpdateCartItem = async (item, field, value) => {
//     try {
//       const updatedItem = {
//         _id: item._id, // important: backend needs the cart item ID
//         [field]: value,
//         subTotal: parseInt(item.price) * (field === 'quantity' ? value : item.quantity),
//       };
//       // if product size available
//       if(field === 'size'){
//         getData(`/api/product/${props?.item[0]?.productId}`).then((res)=>{
//          const product =  res?.product;

//          const item = product?.size?.filter((size)=>
//           size?.includes(value)
//          )
//          if(item?.length !== 0){
//            const res =  editData(`/api/cart/update`, updatedItem);
//       context?.alertBox("success", res?.data?.message || "item add Successfully");
//       context?.getCartItems();

//          }else{
//           context?.alertBox("error","size Not available")
//          }
//         })
//       }   
//        // if product weight available
//       if(field === 'weight'){
//         getData(`/api/product/${props?.item[0]?.productId}`).then((res)=>{
//          const product =  res?.product;

//          const item = product?.productWeight?.filter((w)=>
//           w?.includes(value)
//          )
//          if(item?.length !== 0){
//            const res =  editData(`/api/cart/update`, updatedItem);
//       context?.alertBox("success", res?.data?.message || "item add Successfully");
//       context?.getCartItems();

//          }else{
//           context?.alertBox("error","size Not available")
//          }
//         })
//       }    
//        // if product ram available
//       if(field === 'ram'){
//         getData(`/api/product/${props?.item[0]?.productId}`).then((res)=>{
//          const product =  res?.product;

//          const item = product?.proCatRam?.filter((size)=>
//           size?.includes(value)
//          )
//          if(item?.length !== 0){
//            const res =  editData(`/api/cart/update`, updatedItem);
//       context?.alertBox("success", res?.data?.message || "item add Successfully");
//       context?.getCartItems();

//          }else{
//           context?.alertBox("error","size Not available")
//          }
//         })
//       }   
      
//     } catch (err) {
//       console.error("Error updating cart:", err);
//       context?.alertBox("error", "Failed to update cart item");
//     }
//   };

// //   const handleUpdateCartItem = async (item, field, value) => {
// //   try {
// //     const updatedItem = {
// //       _id: item._id, // backend needs the cart item ID
// //       [field]: value,
// //       subTotal: parseInt(item.price) * (field === 'quantity' ? value : item.quantity),
// //     };

// //     // fields that need validation from product
// //     const validationFields = ['size', 'productWeight', 'proCatRam'];

// //     if (validationFields.includes(field)) {
// //       // get product by ID
// //       const res = await getData(`/api/product/${props?.item[0]?.productId}`);
// //       const product = res?.product;

// //       let isAvailable = false;

// //       if (field === 'size') {
// //         isAvailable = product?.size?.includes(value);
// //       } else if (field === 'productWeight') {
// //         isAvailable = product?.productWeight?.includes(value);
// //       } else if (field === 'proCatRam') {
// //         isAvailable = product?.proCatRam?.includes(value);
// //       }

// //       if (isAvailable) {
// //         const res = await editData(`/api/cart/update`, updatedItem);
// //         context?.alertBox("success", res?.data?.message);
// //         context?.getCartItems();
// //       } else {
// //         context?.alertBox("error", `${field} not available`);
// //       }
// //     } 
// //     else {
// //       // normal quantity update
// //       const res = await editData(`/api/cart/update`, updatedItem);
// //       context?.alertBox("success", res?.data?.message);
// //       context?.getCartItems();
// //     }

// //   } catch (error) {
// //     console.error("Error updating cart item:", error);
// //     context?.alertBox("error", "Something went wrong while updating the cart.");
// //   }
// // };




    
//   return (
//     <div className="flex justify-center !p-4 sm:!p-8 bg-gray-50 min-h-screen">
//       <div className="flex flex-col lg:flex-row w-full max-w-6xl !space-y-8 lg:!space-y-0 lg:!space-x-8">

//         {/* LEFT SIDE */}
//         <div className="w-full lg:w-2/3 bg-white !p-6 shadow-md rounded-lg border border-gray-100 overflow-y-scroll h-[70vh]">
//           <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b pb-3">
//             Your Cart
//             <span className="text-sm font-normal text-gray-500 !ml-2">
//               There are{' '}
//               <strong className="font-semibold text-red-500">
//                 {context?.cartData?.length}
//               </strong>{' '}
//               products in your cart
//             </span>
//           </h2>

//           <div className="!space-y-4">
//             {Array.isArray(context?.cartData) && context.cartData.length > 0 ? (
//               context.cartData.map((item, ind) => (
//                 <div key={ind} className="flex relative border-b last:border-b-0 !py-4">
                  
//                   {/*  Remove Button */}
//                   <button
//                     className="absolute top-0 right-0 !p-1 text-gray-400 hover:text-red-500 transition-colors"
//                     onClick={() => removeItem(item?._id)}
//                   >
//                     <MdClose className="h-5 w-5" />
//                   </button>

//                   {/*  Product Image */}
//                   <div className="w-24 h-24 !mr-4 flex-shrink-0">
//                     <img
//                       src={item.images}
//                       alt={item.name}
//                       className="w-full h-full object-cover rounded-md"
//                     />
//                   </div>

//                   {/*  Product Details */}
//                   <div className="flex-grow">
//                     <p className="text-xs text-gray-600 font-semibold uppercase">{item.brand}</p>
//                     <p className="text-base font-medium text-gray-900">{item.name}</p>
//                     <Rating name="size-small" readOnly defaultValue={item.rating} size="small" />

//                     <div className="flex flex-wrap items-center gap-3 !mt-2">

//                       {/* Size */}
//                       {item.size && (
//                         <div className="flex items-center text-sm border rounded-md">
//                           <span className="!px-1 text-gray-700 font-medium">Size:</span>
//                           <Select
//                             value={item.size}
//                             onChange={(e) => handleUpdateCartItem(item, 'size', e.target.value)}
//                             disableUnderline
//                             variant="standard"
//                             className="!px-2"
//                           >
//                             {['S', 'M', 'L', 'XL'].map((s) => (
//                               <MenuItem key={s} value={s}>{s}</MenuItem>
//                             ))}
//                           </Select>
//                         </div>
//                       )}

//                       {/* Weight */}
//                       {item.weight && (
//                         <div className="flex items-center text-sm border rounded-md">
//                           <span className="!px-1 text-gray-700 font-medium">Weight:</span>
//                           <Select
//                             value={item.weight}
//                             onChange={(e) => handleUpdateCartItem(item, 'weight', e.target.value)}
//                             disableUnderline
//                             variant="standard"
//                             className="!px-2"
//                           >
//                             {['1kg', '2kg', '3kg', '5kg', '400kg', '200kg',].map((w) => (
//                               <MenuItem key={w} value={w}>{w}</MenuItem>
//                             ))}
//                           </Select>
//                         </div>
//                       )}

//                       {/* RAM */}
//                       {item.ram && (
//                         <div className="flex items-center text-sm border rounded-md">
//                           <span className="!px-1 text-gray-700 font-medium">RAM:</span>
//                           <Select
//                             value={item.ram}
//                             onChange={(e) => handleUpdateCartItem(item, 'ram', e.target.value)}
//                             disableUnderline
//                             variant="standard"
//                             className="!px-2"
//                           >
//                             {['4GB', '8GB', '16GB' , '32GB','64GB','141gb'].map((r) => (
//                               <MenuItem key={r} value={r}>{r}</MenuItem>
//                             ))}
//                           </Select>
//                         </div>
//                       )}

//                       {/* Quantity */}
//                       <div className="flex items-center text-sm border rounded-md">
//                         <span className="!px-1 text-gray-700 font-medium">Qty:</span>
//                         <Select
//                           value={item.quantity}
//                           onChange={(e) => handleUpdateCartItem(item, 'quantity', parseInt(e.target.value))}
//                           disableUnderline
//                           variant="standard"
//                           className="!px-2"
//                         >
//                           {[1, 2, 3, 4, 5].map((q) => (
//                             <MenuItem key={q} value={q}>{q}</MenuItem>
//                           ))}
//                         </Select>
//                       </div>
//                     </div>

//                     {/*  Price */}
//                     <div className="flex items-baseline !mt-2">
//                       <span className="text-lg font-bold text-red-500 !mr-2">Rs.{item.price}</span>
//                       {item.oldPrice && (
//                         <span className="text-sm line-through text-gray-400 !mr-3">Rs.{item.oldPrice}</span>
//                       )}
//                       {item.discount && (
//                         <span className="text-sm font-semibold text-red-500">{item.discount}% OFF</span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p className="text-gray-500 text-center !py-8">Your cart is empty</p>
//             )}
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="w-full lg:w-1/3">
//           <div className="bg-white !p-6 shadow-md rounded-lg border border-gray-100">
//             <h3 className="text-lg font-semibold text-gray-800 !mb-4 border-b !pb-3">Cart Totals</h3>

//             <div className="!space-y-3">
//               <div className="flex justify-between text-gray-700">
//                 <span>Subtotal</span>
//                 <span>
//                   {(
//                     Array.isArray(context?.cartData) && context.cartData.length
//                       ? context.cartData.map((item) => parseInt(item.price) * item.quantity).reduce((a, b) => a + b, 0)
//                       : 0
//                   ).toLocaleString('en-US', { style: 'currency', currency: 'PKR' })}
//                 </span>
//               </div>

//               <div className="flex justify-between text-gray-700">
//                 <span>Shipping</span>
//                 <span className="font-semibold text-green-600">Free</span>
//               </div>

//               <div className="flex justify-between border-t !pt-2">
//                 <span className="text-xl font-bold text-gray-800">Total</span>
//                 <span>
//                   {(
//                     Array.isArray(context?.cartData) && context.cartData.length
//                       ? context.cartData.map((item) => parseInt(item.price) * item.quantity).reduce((a, b) => a + b, 0)
//                       : 0
//                   ).toLocaleString('en-US', { style: 'currency', currency: 'PKR' })}
//                 </span>
//               </div>
//             </div>

//             <button
//               className="!mt-6 w-full flex items-center justify-center bg-red-500 hover:bg-red-600 text-white font-semibold !py-3 rounded-lg shadow-md transition duration-200"
//               onClick={() => console.log('Proceed to Checkout')}
//             >
//               <HiOutlineShoppingBag className="h-5 w-5 !mr-2" />
//               CHECKOUT
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewCart;




import React, { useContext, useEffect, useState } from 'react';
import { MdClose } from 'react-icons/md';
import { Select, MenuItem } from '@mui/material';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { myContext } from '../../App';
import Rating from '@mui/material/Rating';
import { deleteData, editData, getData } from '../../utils/api';

const ViewCart = () => {
  const context = useContext(myContext);
  const [proData, setProData] = useState([]); // store product info for each cart item

  //  Remove Item
  const removeItem = async (id) => {
    const res = await deleteData(`/api/cart/delete/${id}`);
    context?.alertBox("success", res?.message);
    context?.getCartItems();
  };

  //  Fetch product details for each item (to get size, weight, RAM options)
  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const results = await Promise.all(
          context.cartData.map((item) => getData(`/api/product/${item.productId}`))
        );
        setProData(results.map((r) => r.product));
      } catch (error) {
        console.error("Failed to fetch product data", error);
      }
    };

    if (Array.isArray(context.cartData) && context.cartData.length > 0) {
      fetchProductData();
    }
  }, [context.cartData]);

  //  Update cart item
  const handleUpdateCartItem = async (item, field, value) => {
    try {
      const updatedItem = {
        _id: item._id,
        [field]: value,
        subTotal: parseInt(item.price) * (field === 'quantity' ? value : item.quantity),
      };

      //   Find product data for current item
      const product = proData.find((p) => p?._id === item.productId);

      // validate fields against product options
      let isAvailable = true;

      if (field === 'size' && product?.size?.length) {
        isAvailable = product.size.includes(value);
      } else if (field === 'weight' && product?.productWeight?.length) {
        isAvailable = product.productWeight.includes(value);
      } else if (field === 'ram' && product?.proCatRam?.length) {
        isAvailable = product.proCatRam.includes(value);
      }

      if (!isAvailable) {
        context?.alertBox("error", `${field} not available`);
        return;
      }

      const res = await editData(`/api/cart/update`, updatedItem);
      context?.alertBox("success", res?.data?.message || "Item updated successfully");
      context?.getCartItems();
    } catch (err) {
      console.error("Error updating cart:", err);
      context?.alertBox("error", "Failed to update cart item");
    }
  };

  return (
    <div className="flex justify-center !p-4 sm:!p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col lg:flex-row w-full max-w-6xl !space-y-8 lg:!space-y-0 lg:!space-x-8">

        {/* LEFT SIDE */}
        <div className="w-full lg:w-2/3 bg-white !p-6 shadow-md rounded-lg border border-gray-100 overflow-y-scroll h-[70vh]">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b pb-3">
            Your Cart
            <span className="text-sm font-normal text-gray-500 !ml-2">
              There are{' '}
              <strong className="font-semibold text-red-500">
                {context?.cartData?.length}
              </strong>{' '}
              products in your cart
            </span>
          </h2>

          <div className="!space-y-4">
            {Array.isArray(context?.cartData) && context.cartData.length > 0 ? (
              context.cartData.map((item, ind) => (
                <div key={ind} className="flex relative border-b last:border-b-0 !py-4">
                  
                  {/*  Remove Button */}
                  <button
                    className="absolute top-0 right-0 !p-1 text-gray-400 hover:text-red-500 transition-colors"
                    onClick={() => removeItem(item?._id)}
                  >
                    <MdClose className="h-5 w-5" />
                  </button>

                  {/* 🖼 Product Image */}
                  <div className="w-24 h-24 !mr-4 flex-shrink-0">
                    <img
                      src={item.images}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>

                  {/*   Product Details */}
                  <div className="flex-grow">
                    <p className="text-xs text-gray-600 font-semibold uppercase">{item.brand}</p>
                    <p className="text-base font-medium text-gray-900">{item.name}</p>
                    <Rating name="size-small" readOnly defaultValue={item.rating} size="small" />

                    <div className="flex flex-wrap items-center gap-3 !mt-2">

                      {/* Size */}
                      {item.size && (
                        <div className="flex items-center text-sm border rounded-md">
                          <span className="!px-1 text-gray-700 font-medium">Size:</span>
                          <Select
                            value={item.size}
                            onChange={(e) => handleUpdateCartItem(item, 'size', e.target.value)}
                            disableUnderline
                            variant="standard"
                            className="!px-2"
                          >
                            {(proData[ind]?.size || []).map((s, i) => (
                              <MenuItem key={i} value={s}>{s}</MenuItem>
                            ))}
                          </Select>
                        </div>
                      )}

                      {/* Weight */}
                      {item.weight && (
                        <div className="flex items-center text-sm border rounded-md">
                          <span className="!px-1 text-gray-700 font-medium">Weight:</span>
                          <Select
                            value={item.weight}
                            onChange={(e) => handleUpdateCartItem(item, 'weight', e.target.value)}
                            disableUnderline
                            variant="standard"
                            className="!px-2"
                          >
                            {(proData[ind]?.productWeight || []).map((w, i) => (
                              <MenuItem key={i} value={w}>{w}</MenuItem>
                            ))}
                          </Select>
                        </div>
                      )}

                      {/* RAM */}
                      {item.ram && (
                        <div className="flex items-center text-sm border rounded-md">
                          <span className="!px-1 text-gray-700 font-medium">RAM:</span>
                          <Select
                            value={item.ram}
                            onChange={(e) => handleUpdateCartItem(item, 'ram', e.target.value)}
                            disableUnderline
                            variant="standard"
                            className="!px-2"
                          >
                            {(proData[ind]?.proCatRam || []).map((r, i) => (
                              <MenuItem key={i} value={r}>{r}</MenuItem>
                            ))}
                          </Select>
                        </div>
                      )}

                      {/* Quantity */}
                      <div className="flex items-center text-sm border rounded-md">
                        <span className="!px-1 text-gray-700 font-medium">Qty:</span>
                        <Select
                          value={item.quantity}
                          onChange={(e) => handleUpdateCartItem(item, 'quantity', parseInt(e.target.value))}
                          disableUnderline
                          variant="standard"
                          className="!px-2"
                        >
                          {[1, 2, 3, 4, 5,6,7,8,9].map((q) => (
                            <MenuItem key={q} value={q}>{q}</MenuItem>
                          ))}
                        </Select>
                      </div>
                    </div>

                    {/*    Price */}
                    <div className="flex items-baseline !mt-2">
                      <span className="text-lg font-bold text-red-500 !mr-2">Rs.{item.price}</span>
                      {item.oldPrice && (
                        <span className="text-sm line-through text-gray-400 !mr-3">Rs.{item.oldPrice}</span>
                      )}
                      {item.discount && (
                        <span className="text-sm font-semibold text-red-500">{item.discount}% OFF</span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center !py-8">Your cart is empty</p>
            )}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white !p-6 shadow-md rounded-lg border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 !mb-4 border-b !pb-3">Cart Totals</h3>

            <div className="!space-y-3">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>
                  {(
                    Array.isArray(context?.cartData) && context.cartData.length
                      ? context.cartData.map((item) => parseInt(item.price) * item.quantity).reduce((a, b) => a + b, 0)
                      : 0
                  ).toLocaleString('en-US', { style: 'currency', currency: 'PKR' })}
                </span>
              </div>

              <div className="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>

              <div className="flex justify-between border-t !pt-2">
                <span className="text-xl font-bold text-gray-800">Total</span>
                <span>
                  {(
                    Array.isArray(context?.cartData) && context.cartData.length
                      ? context.cartData.map((item) => parseInt(item.price) * item.quantity).reduce((a, b) => a + b, 0)
                      : 0
                  ).toLocaleString('en-US', { style: 'currency', currency: 'PKR' })}
                </span>
              </div>
            </div>

            <button
              className="!mt-6 w-full flex items-center justify-center bg-red-500 hover:bg-red-600 text-white font-semibold !py-3 rounded-lg shadow-md transition duration-200"
              onClick={() => console.log('Proceed to Checkout')}
            >
              <HiOutlineShoppingBag className="h-5 w-5 !mr-2" />
              CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewCart;
