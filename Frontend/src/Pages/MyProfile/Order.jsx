
// import React, { useEffect, useState } from 'react';
// import {getData} from "../../utils/api"
// // Mock data (same as before)
// const mockOrder = {
//   orderId: '68f89607228ddb479bb4e17d8',
//   paymentId: 'CASH ON DELIVERY',
//   name: 'Hassan',
//   phoneNumber: '914578254444',
//   address: {
//     type: 'Home',
//     detail: 'jjiiiiiii mumbai asdasas india india',
//     pincode: '44555',
//   },
//   totalAmount: '6,784',
//   email: 'vikyzy@forexnews.bg',
//   userId: '68c00f5f228db479bbf52847',
//   orderStatus: 'Confirm',
//   date: '2025-10-22',
//   products: [
//     {
//       productId: '68f49bc2228ddb479bb47698a',
//       title: 'Embroidered Satin Saree',
//       image: 'path-to-saree-image.jpg',
//       quantity: 1,
//       price: '₹4,785.00',
//       subtotal: '₹4,785.00',
//     },
//     {
//       productId: '68f49bc5228ddb479bb47698e',
//       title: 'Men Pure Cotton Striped Casual Shirt (Long Title to Test Scroll Alignment)', // Long title to force scroll
//       image: 'path-to-shirt-image.jpg',
//       quantity: 1,
//       price: '₹1,999.00',
//       subtotal: '₹1,999.00',
//     },
//   ],
// };

// const Order = () => {
//   const [isOrderDetailsVisible, setIsOrderDetailsVisible] = useState(true);
//   const [order, setOrder] = useState([])
// useEffect(()=>{
//   getData('/api/order/orderList').then((res)=>{
//     setOrder(res?.data)
//   })
// },[])
//   const toggleDetails = () => {
//     setIsOrderDetailsVisible(!isOrderDetailsVisible);
//   };

//   return (
//     <div className="!p-4 sm:!p-8 bg-gray-50 min-h-screen">
//       <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg border border-gray-200">

//         {/* Header Section */}
//         <div className="!p-5 border-b border-gray-200">
//           <h1 className="text-xl font-semibold text-gray-800">My Orders</h1>
//           <p className="text-sm text-red-600">There are <span className="font-bold">{order?.length}</span> orders</p>
//         </div>

//         {/* Order Card Body */}
//         <div className="!p-4">
          
//           {/* Main Scrollable Container: overflow-x-auto wraps everything */}
//           <div className="relative overflow-x-auto">
//             <div className="min-w-max"> 
//               {/* --- 1. Combined Order Summary Header --- */}
//               <div className="hidden md:flex text-xs uppercase font-medium text-gray-500 bg-gray-50 !p-3 sticky top-0 border-b border-gray-200">
//                 <div className="min-w-[200px] !pr-2">Order ID</div>
//                 <div className="min-w-[150px] !pr-2">Payment ID</div>
//                 <div className="min-w-[100px] !pr-2">Name</div>
//                 <div className="min-w-[150px] !pr-2">Phone Number</div>
//                 <div className="min-w-[250px] !pr-2">Address</div>
//                 <div className="min-w-[100px] !pr-2">Pincode</div>
//                 <div className="min-w-[120px] !pr-2">Total Amount</div>
//                 <div className="min-w-[250px] !pr-2">Email</div>
//                 <div className="min-w-[300px] !pr-2">User ID</div>
//                 <div className="min-w-[120px] !pr-2">Order Status</div>
//                 <div className="min-w-[100px] !pr-2">Date</div>
//               </div>

//               {/* --- 2. Combined Order Summary Data Row --- */}
//                {
//                   order?.length !==0 && order.map((order,ind)=>{
//                     return(
//                       <>
//                        <div key={ind} className="flex items-center text-sm border-b h-full !py-3">
               
//                 <div
//                   className="flex items-center min-w-[200px] text-red-600 font-medium cursor-pointer !pr-2"
//                   onClick={toggleDetails}
//                 >
//                   <button
//                     className="!mr-2 text-xl transition-transform duration-300 transform"
//                     aria-expanded={isOrderDetailsVisible}
//                   >
//                     {isOrderDetailsVisible ? '∧' : '∨'} {/* Toggle Arrow */}
//                   </button>
//                   <span className="truncate">{mockOrder.orderId}</span>
//                 </div>
//                 <div className="min-w-[150px] !pr-2">{order._id}</div>
//                 <div className="min-w-[150px] !pr-2">{order._paymentId || "Cash On Delivery"}</div>
//                 <div className="min-w-[100px] !pr-2">{order.userId?.name}</div>
//                 <div className="min-w-[150px] !pr-2">{order?.userId?.mobile}</div>
//                 <div className="flex flex-col min-w-[250px] !pr-2">
//                   <span className="bg-gray-200 text-xs !px-2 !py-0.5 rounded-sm self-start !mb-1">
//                     {order.delivery_address?.addressType }
//                   </span>
//                   <span className="text-gray-600 text-xs truncate">
//                     {order.delivery_address?.address_line}
//                   </span>
//                 </div>
//                 <div className="min-w-[100px] !pr-2">{order.delivery_address?.pincode}</div>
//                 <div className="min-w-[120px] !pr-2 font-medium">{order.totalAmt}</div>
//                 <div className="min-w-[250px] !pr-2 text-red-600 truncate">{order.userId?.email}</div>
//                 <div className="min-w-[300px] !pr-2 text-red-600 truncate">{order.userId?._id}</div>
//                 <div className="min-w-[120px] !pr-2">
//                   <span className="bg-green-500 text-white text-xs font-semibold !px-3 !py-1 rounded-sm">
//                     {mockOrder.orderStatus}
//                   </span>
//                 </div>
//                 <div className="min-w-[100px] !pr-2">{mockOrder.date}</div>
//               </div>
//                       </>
//                     )
//                   })
//                 }
             

//               {/* --- 3. Product Details Section (Toggled) --- */}
//               <div
//                 className={`transition-all duration-500 ease-in-out overflow-hidden ${isOrderDetailsVisible ? 'max-h-screen pt-2' : 'max-h-0'}`}
//               >
//                   {/* Product Details Header */}
//                   <div className="grid grid-cols-10 text-xs uppercase font-medium text-gray-500 !mb-2 border-b !pb-1">
//                     <div className="col-span-3 min-w-[200px]">Product ID</div>
//                     <div className="col-span-3 min-w-[300px]">Product Title</div>
//                     <div className="min-w-[80px]">Image</div>
//                     <div className="min-w-[80px]">Quantity</div>
//                     <div className="min-w-[100px]">Price</div>
//                     <div className="min-w-[100px]">Sub Total</div>
//                   </div>

//                   {/* List of Products */}
//                   {mockOrder.products.map((product) => (
//                     <div key={product.productId} className="grid grid-cols-10 items-center !py-2 border-b border-gray-100 last:border-b-0 text-sm">
//                       <div className="col-span-3 min-w-[200px] text-red-600 truncate !pr-2">{product.productId}</div>
//                       <div className="col-span-3 min-w-[300px]">{product.title}</div>
//                       <div className="w-10 h-10 overflow-hidden rounded min-w-[80px]">
//                         <img
//                           src={product.image}
//                           alt={product.title}
//                           className="w-full h-full object-cover"
//                           onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/40" }}
//                         />
//                       </div>
//                       <div className="min-w-[80px]">{product.quantity}</div>
//                       <div className="font-medium min-w-[100px]">{product.price}</div>
//                       <div className="font-medium min-w-[100px]">{product.subtotal}</div>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           </div>

         
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Order;


// import React, { useEffect, useState } from 'react';
// //  import {getData} from "../../utils/api"

// // Assuming the path is correct
// import { getData } from "../../utils/api"; 
// import OrderRow from './OrderRow'; 

// // Mock data structure for the list
// const mockOrders = [
//     { 
//         _id: '68f89607228ddb479bb4e17d8', 
//         paymentId: 'CASH ON DELIVERY', 
//         totalAmt: '6,784', 
//         orderStatus: 'Confirm', 
//         createdAt: new Date(),
//         userId: { name: 'Hassan', mobile: '914578254444', email: 'vikyzy@forexnews.bg', _id: '68c00f5f228db479bbf52847' }, 
//         delivery_address: { addressType: 'Home', address_line: 'jjiiiiiii mumbai asdasas india india', pincode: '44555' },
//         products: [
//             { productId: 'P1', title: 'Embroidered Satin Saree', image: '', quantity: 1, price: '₹4,785.00' },
//             { productId: 'P2', title: 'Men Pure Cotton Striped Casual Shirt', image: '', quantity: 1, price: '₹1,999.00' },
//         ],
//     },
//     { 
//         _id: '68f89607228ddb479bb4e17d9', 
//         paymentId: 'Stripe_XYZ', 
//         totalAmt: '1,200', 
//         orderStatus: 'Shipped', 
//         createdAt: new Date(),
//         userId: { name: 'Ali', mobile: '9123456789', email: 'ali@example.com', _id: '68c00f5f228db479bbf52848' }, 
//         delivery_address: { addressType: 'Work', address_line: 'Delhi, India', pincode: '110001' },
//         products: [
//             { productId: 'P3', title: 'Running Shoes', image: '', quantity: 2, price: '₹600.00' },
//         ],
//     },
// ];

// const Order = () => {
//   const [order, setOrder] = useState(mockOrders); // Use mockOrders for testing, or an empty array
//   const [loading, setLoading] = useState(false);
//   const [orders, setOrders] = useState([]); // Use mockOrders for testing, or an empty array

  
  
//   useEffect(() => {
//     setLoading(true);
//     // Use the actual getData function from props/context if available, otherwise the mock
//     getData('/api/order/orderList').then((res) => {
//       setOrders(res?.data || []);
//       setLoading(false);
//     }).catch(() => setLoading(false));
//   }, []);

//   return (
//     <div className="!p-4 sm:!p-8 bg-gray-50 min-h-screen">
//       <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg border border-gray-200">

//         {/* Header Section */}
//         <div className="!p-5 border-b border-gray-200">
//           <h1 className="text-xl font-semibold text-gray-800">My Orders</h1>
//           <p className="text-sm text-red-600">There are <span className="font-bold">{orders?.length}</span> orders</p>
//         </div>

//         {/* Order Card Body */}
//         <div className="!p-4">
          
//           {/* Main Scrollable Container: overflow-x-auto wraps everything */}
//           <div className="relative overflow-x-auto">
//             <div className="min-w-max"> 
              
//               {/* --- 1. Combined Order Summary Header (STATIC) --- */}
//               {/* Note: Header remains outside the map to display only once */}
//               <div className="hidden md:flex text-xs uppercase font-medium text-gray-500 bg-gray-50 !p-3 sticky top-0 border-b border-gray-200">
//                 <div className="min-w-[200px] !pr-2">Order ID</div>
//                 <div className="min-w-[150px] !pr-2 !mr-8">Payment ID</div>
//                 <div className="min-w-[100px] !pr-2 ">Name</div>
//                 <div className="min-w-[150px] !pr-2">Phone Number</div>
//                 <div className="min-w-[250px] !pr-2">Address</div>
//                 <div className="min-w-[100px] !pr-2">Pincode</div>
//                 <div className="min-w-[120px] !pr-2">Total Amount</div>
//                 <div className="min-w-[250px] !pr-2">Email</div>
//                 <div className="min-w-[300px] !pr-2">User ID</div>
//                 <div className="min-w-[120px] !pr-2">Order Status</div>
//                 <div className="min-w-[100px] !pr-2">Date</div>
//               </div>

//               {/* --- 2. Render Order Rows (DYNAMIC) --- */}
//               {loading ? (
//                   <div className="text-center !py-4 text-gray-500">Loading orders...</div>
//               ) : orders.length > 0 ? (
//                   orders.map((orderItem) => (
//                       <OrderRow 
//                           key={orderItem._id} 
//                           order={orderItem} 
//                       />
                      
//                   ))
//               ) : (
//                   <div className="text-center !py-4 text-gray-500">No orders found.</div>
//               )}
//             </div>
//           </div>

//           {/* Scroll indicator (Optional, kept for visual fidelity) */}
          
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Order;







import React, { useEffect, useState } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import DeleteIcon from "@mui/icons-material/Delete";
import { getData } from "../../utils/api";

const Order = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openOrder, setOpenOrder] = useState(null);
const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]); // Use mockOrders for testing, or an empty array

  
  
  useEffect(() => {
    setLoading(true);
    // Use the actual getData function from props/context if available, otherwise the mock
    getData('/api/order/orderList').then((res) => {
      setOrders(res?.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  

  const handleToggleOrder = (orderId) => {
    setOpenOrder(openOrder === orderId ? null : orderId);
  };

  // const handleStatusChange = (orderId, newStatus) => {
  //   console.log(`Order ${orderId} status changed to: ${newStatus}`);
  // };

  // const handleDelete = (orderId) => {
  //   console.log(`Delete order ${orderId}`);
  //   // TODO: trigger API call or confirm dialog
  // };

  return (
    <section className="bg-white   shadow-md !p-6 !mt-8 rounded-lg flex item-center justify-center  ">
      {/* <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">
          Recent Orders
        </h3>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search here..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            sx: { borderRadius: "8px" },
          }}
        />
      </div> */}

      {/* Orders table */}
      <div className="max-h-[600px] overflow-x-scroll w-full lg:w-[58vw]   h-[80vh] overflow-y-scroll rounded-lg ">
        <table className="w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-xs uppercase sticky top-0 z-10">
            <tr>
              <th className="!px-4 !py-3"></th>
              <th className="!px-4 !py-3">ORDER ID</th>
              <th className="!px-4 !py-3">PAYMENT ID</th>
              <th className="!px-4 !py-3">NAME</th>
              <th className="!px-4 !py-3">PHONE</th>
              <th className="!px-4 !py-3">ADDRESS</th>
              <th className="!px-4 !py-3">PINCODE</th>
              <th className="!px-4 !py-3">TOTAL</th>
              <th className="!px-4 !py-3">EMAIL</th>
              <th className="!px-4 !py-3">USER ID</th>
              <th className="!px-4 !py-3">STATUS</th>
              <th className="!px-4 !py-3">DATE</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, ind) => (
              <React.Fragment key={order?._id}>
                <tr className="border-b">
                  <td className="!px-4 !py-2">
                    <Button
                      onClick={() => handleToggleOrder(order?._id)}
                      className="!rounded-full"
                    >
                      {openOrder === order?._id ? (
                        <KeyboardArrowUpIcon />
                      ) : (
                        <KeyboardArrowDownIcon />
                      )}
                    </Button>
                  </td>
                  <td className="!px-4 !py-3">{order?._id || "Cash On Delivery"}</td>
                  <td className="!px-4 !py-3">{order.paymentId || "Cash On Delivery" }</td>
                  <td className="!px-4 !py-3">{order?.userId?.name || 'N/A'}</td>
                  <td className="!px-4 !py-3">{order.userId?.mobile || 'N/A'}</td>
                  <td className="!px-4 !py-3 whitespace-pre-wrap">
                     {/* {order.delivery_address?.address_line || 'N/A'} */}
                     <span className="bg-gray-200 text-xs !px-2 !py-0.5 rounded-sm self-start !mb-1">
            {order.delivery_address?.addressType || 'N/A'}
          </span>
          <br />
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.address_line || 'N/A'}
          </span>
          <br />
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.landMark || 'N/A'}
          </span>
          <br />
          <span className="text-gray-600 text-xs truncate">
            {order.delivery_address?.city || 'N/A'},
            {order.delivery_address?.country || 'N/A'}
          </span>
                  </td>
                  <td className="!px-4 !py-3">{order.delivery_address?.pincode || 'N/A'}</td>
                  <td className="!px-4 !py-3">{order?.totalAmt}</td>
                  <td className="!px-4 !py-3">{order?.userId?.email}</td>
                  <td className="!px-4 !py-3">{order.userId?._id || 'N/A'}</td>
                  <td className="!px-4 !py-3">
                    {/* <FormControl
                      variant="outlined"
                      size="small"
                      sx={{ minWidth: 120 }}
                    >
                      <Select
                        value={order?.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order?._id, e.target.value)
                        }
                      >
                        <MenuItem value="Pending">Pending</MenuItem>
                        <MenuItem value="Confirm">Confirm</MenuItem>
                        <MenuItem value="Shipped">Shipped</MenuItem>
                        <MenuItem value="Delivered">Delivered</MenuItem>
                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                      </Select>
                    </FormControl> */}
                    <span className={`text-white text-xs font-semibold !px-3 !py-1 rounded-sm ${order.order_status === 'confirm' ? 'bg-green-500' : 'bg-yellow-500' }`}>
            {order.order_status || 'Pending'}
          </span>
                  </td>
                  <td className="!px-4 !py-3">{new Date(order.createdAt).toLocaleDateString() || 'N/A'}</td>
                  {/* <td className="!px-4 !py-3">
                    <DeleteIcon
                      className="text-red-500 cursor-pointer"
                      onClick={() => handleDelete(order?._id)}
                    />
                  </td> */}
                </tr>

                {/* Expandable Products */}
                {openOrder === order?._id && (
                  <tr className="border-b bg-gray-50">
                    <td className="!px-4 !py-2" colSpan={13}>
                      <div className="max-h-64 overflow-y-auto border border-gray-200 rounded">
                        <table className="min-w-full text-sm text-left text-gray-700">
                          <thead className="bg-gray-200 text-xs uppercase sticky top-0 z-10">
                            <tr>
                              <th className="!px-3 !py-2">PRODUCT ID</th>
                              <th className="!px-3 !py-2">TITLE</th>
                              <th className="!px-3 !py-2">IMAGE</th>
                              <th className="!px-3 !py-2">QTY</th>
                              <th className="!px-3 !py-2">PRICE</th>
                              <th className="!px-3 !py-2"> Total PRICE</th>

                            </tr>
                          </thead>
                          <tbody>
                            {order.products.map((product) => (
                              <tr
                                key={product.productId}
                                className="border-t"
                              >
                                <td className="!px-3 !py-2">
                                  {product.productId || 'N/A'}
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.productTitle?.substr(0,60)}
                                </td>
                                <td className="!px-3 !py-2">
                                  <img
                                    src={product.images}
                                    alt={product.productTitle}
                                    className="w-10 h-10 rounded-full"
                                  />
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.quantity}
                                </td>
                                <td className="!px-3 !py-2">
                                  {product.price}
                                </td>
                                 <td className="!px-3 !py-2">
                                  {product.subTotal || product.price}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Order;
