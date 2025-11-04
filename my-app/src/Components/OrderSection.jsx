import React, { useEffect, useState } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Button,
} from "@mui/material";
import Pagination from '@mui/material/Pagination';
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import DeleteIcon from "@mui/icons-material/Delete";
import { editData, getData } from "../../../Frontend/src/utils/api";
import { useContext } from "react";
import { myContext } from "../App";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

const OrdersSection = () => {
  const context = useContext(myContext)
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState("");
  const [openOrder, setOpenOrder] = useState(null);
const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]); // Use mockOrders for testing, or an empty array
  const [pageOrder, setPageOrder] = useState(1)
  const [orderStatus, setOrderStatus] = useState(''); // Use mockOrders for testing, or an empty array
const [totalOrdersData, setTotalOrdersData] = useState([])
const [orderData, setOrderData] = useState([])


  const searchInp = useRef();
  useEffect(() => {
    setLoading(true);
    // Use the actual getData function from props/context if available, otherwise the mock
    getData(`/api/order/orderList?page=${pageOrder}&limit=5`).then((res) => {
      setOrders(res?.data || []);
      setOrderData(res?.data)

      setLoading(false);
    })
    getData(`/api/order/orderList`).then((res)=>{
      if(res?.error === false){
        setTotalOrdersData(res.data)
      }
    })
    .catch(() => setLoading(false));
  }, [orderStatus,pageOrder]);


// useEffect(()=>{
//   if(searchQuery !== "" ){
//     const filterOrders = totalOrdersData?.data?.filter((orders)=>
//     orders?._id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     orders?.userId?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     orders?.userId?.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     orders?.createdAt.includes(searchQuery) 
    
//     );
//     setOrders(filterOrders)
//   }else{
//     getData(`/api/order/orderList?page=${pageOrder}&limit=5`).then((res)=>{
//       if(res?.error === false){
//         setOrders(res)
//         setOrderData(res?.data)
//       }
//     })
//   }
// },[])
  
  // useEffect(() => {
  //   setLoading(true);
  //   // Use the actual getData function from props/context if available, otherwise the mock
  //   getData('/api/order/orderList').then((res) => {
  //     setOrders(res?.data || []);
  //     setLoading(false);
  //   }).catch(() => setLoading(false));
  // }, [orderStatus]);


  // Sample orders (same as yours)
  // const orders = [
  //   {
  //     id: "6887b583228bdb479bba3d66a",
  //     paymentId: "CASH ON DELIVERY",
  //     name: "Ayush Kumar Mishra",
  //     phone: "919827886636",
  //     address:
  //       "Home\nAPJ Abdul Kalam Hall Of Residence\nBhubaneswar, Odisha - 751029 India\n919827886636",
  //     pincode: "751029",
  //     totalAmount: 2049,
  //     email: "amish***",
  //     userId: "68851af0228db479bb9ee08a",
  //     orderStatus: "Pending",
  //     date: "2025-07-28",
  //     products: [
  //       {
  //         productId: "68862fe9228bdb479bba7374",
  //         title: "Polo Collar Pure Cotton T-shirt",
  //         image:
  //           "https://placehold.co/40x40/E0F2F7/000000?text=T1",
  //         quantity: 1,
  //         price: "₹599.00",
  //       },
  //       {
  //         productId: "6887654228bdb479bba1f67a",
  //         title: "Men Opaque Casual Shirt",
  //         image:
  //           "https://placehold.co/40x40/E0F2F7/000000?text=S1",
  //         quantity: 1,
  //         price: "₹1,450.00",
  //       },
  //     ],
  //   },
  //   // ... your other orders
  // ];
useEffect(() => {
  if (searchQuery.trim() !== "") {
    // check structure of totalOrdersData
    const source = totalOrdersData?.data || totalOrdersData;

    const filtered = source?.filter((order) =>
      order?._id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order?.userId?.name?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      order?.userId?.email?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      order?.createdAt?.includes(searchQuery)
    );

    setOrderData(filtered || []);
  } else {
    // reload default paginated data
    getData(`/api/order/orderList?page=${pageOrder}&limit=5`)
      .then((res) => {
        if (res?.error === false) {
          setOrderData(res?.data || []);
        }
      });
  }
}, [searchQuery, totalOrdersData, pageOrder]);

  const handleToggleOrder = (orderId) => {
    setOpenOrder(openOrder === orderId ? null : orderId);
  };

  
  const handleChange = (e ) => {
    setOrderStatus(e.target.value)

  }; 

  const handleStatusChange = (orderId, newStatus) => {
  // Update UI instantly
  setOrders((prevOrders) =>
    prevOrders.map((order) =>
      order._id === orderId
        ? { ...order, order_status: newStatus }
        : order
    )
  );
const obj ={
  id:orderId,
  order_status: newStatus
}
  editData(`/api/order/updateOrderStatus/${orderId}`,obj).then((res)=>{
    // setOrderStatus(res?.data)
    if(res.data.error === false){
      context?.alertBox("success",res?.message || "status Update")
    }else{
      context?.alertBox("error",res?.message)

    }
  })
  }
  // const handleDelete = (orderId) => {
  //   console.log(`Delete order ${orderId}`);
  //   // TODO: trigger API call or confirm dialog
  // };
const onChangeInput = (e)=>{
  setSearchQuery(e.target.value);
  if(searchInp.current.value === ''){
    console.log('a')
    setPageOrder(1)
  }
}
  // return (
  //   <section className="bg-white shadow-md !p-6 !mt-8 rounded-lg">
  //     <div className="flex justify-between items-center !mb-6">
  //       <h3 className="text-2xl font-semibold text-gray-800">
  //         Recent Orders
  //       </h3>
  //       <TextField
  //         variant="outlined"
  //         size="small"
  //         placeholder="Search here..."
  //         ref={searchInp}
  //         value={searchQuery}
  //         onChange={onChangeInput}
  //         InputProps={{
  //           startAdornment: (
  //             <InputAdornment position="start">
  //               <SearchIcon />
  //             </InputAdornment>
  //           ),
  //           sx: { borderRadius: "8px" },
  //         }}
  //       />
  //     </div>

  //     {/* Orders table */}
  //     <div className="max-h-[600px] overflow-x-auto w-full rounded-lg shadow-md">
  //       <table className="w-full text-sm text-left text-gray-700">
  //         <thead className="bg-gray-100 text-xs uppercase sticky top-0 z-10">
  //           <tr>
  //             <th className="!px-4 !py-3"></th>
  //             <th className="!px-4 !py-3">ORDER ID</th>
  //             <th className="!px-4 !py-3">PAYMENT ID</th>
  //             <th className="!px-4 !py-3">NAME</th>
  //             <th className="!px-4 !py-3">PHONE</th>
  //             <th className="!px-4 !py-3">ADDRESS</th>
  //             <th className="!px-4 !py-3">PINCODE</th>
  //             <th className="!px-4 !py-3">TOTAL</th>
  //             <th className="!px-4 !py-3">EMAIL</th>
  //             <th className="!px-4 !py-3">USER ID</th>
  //             <th className="!px-4 !py-3">STATUS</th>
  //             <th className="!px-4 !py-3">DATE</th>
  //             <th className="!px-4 !py-3">ACTION</th>
  //           </tr>
  //         </thead>

  //         <tbody>
  //           {orderData.map((order, ind) => (
  //             <React.Fragment key={order?._id}>
  //               <tr className="border-b">
  //                 <td className="!px-4 !py-2">
  //                   <Button
  //                     onClick={() => handleToggleOrder(order?._id)}
  //                     className="!rounded-full"
  //                   >
  //                     {openOrder === order?._id ? (
  //                       <KeyboardArrowUpIcon />
  //                     ) : (
  //                       <KeyboardArrowDownIcon />
  //                     )}
  //                   </Button>
  //                 </td>
  //                 <td className="!px-4 !py-3">{order?._id || "Cash On Delivery"}</td>
  //                 <td className="!px-4 !py-3">{order.paymentId || "Cash On Delivery" }</td>
  //                 <td className="!px-4 !py-3">{order?.userId?.name || 'N/A'}</td>
  //                 <td className="!px-4 !py-3">{order.userId?.mobile || 'N/A'}</td>
  //                 <td className="!px-4 !py-3 whitespace-pre-wrap">
  //                    {/* {order.delivery_address?.address_line || 'N/A'} */}
  //                    <span className="bg-gray-200 text-xs !px-2 !py-0.5 rounded-sm self-start !mb-1">
  //           {order.delivery_address?.addressType || 'N/A'}
  //         </span>
  //         <br />
  //         <span className="text-gray-600 text-xs truncate">
  //           {order.delivery_address?.address_line || 'N/A'}
  //         </span>
  //         <br />
  //         <span className="text-gray-600 text-xs truncate">
  //           {order.delivery_address?.landMark || 'N/A'}
  //         </span>
  //         <br />
  //         <span className="text-gray-600 text-xs truncate">
  //           {order.delivery_address?.city || 'N/A'},
  //           {order.delivery_address?.country || 'N/A'}
  //         </span>
  //                 </td>
  //                 <td className="!px-4 !py-3">{order.delivery_address?.pincode || 'N/A'}</td>
  //                 <td className="!px-4 !py-3">{order?.totalAmt}</td>
  //                 <td className="!px-4 !py-3">{order?.userId?.email}</td>
  //                 <td className="!px-4 !py-3">{order.userId?._id || 'N/A'}</td>
  //                 <td className="!px-4 !py-3">
  //                   <FormControl
  //                     variant="outlined"
  //                     size="small"
  //                     sx={{ minWidth: 120 }}
  //                   >
  //                     <Select
  //                       value={order?.order_status || 'Pending' }
  //                       label='Status'
  //                       onChange={(e) =>
  //                         handleStatusChange(order?._id, e.target.value)
  //                       }
  //                     >
  //                       <MenuItem value="pending">Pending</MenuItem>
  //                       <MenuItem value="confirm">Confirm</MenuItem>
  //                       <MenuItem value="shipped">Shipped</MenuItem>
  //                       <MenuItem value="delivered">Delivered</MenuItem>
  //                       <MenuItem value="cancelled">Cancelled</MenuItem>
  //                     </Select>
  //                   </FormControl>
  //                 </td>
  //                 <td className="!px-4 !py-3">{new Date(order.createdAt).toLocaleDateString() || 'N/A'}</td>
  //                 {/* <td className="!px-4 !py-3">
  //                   <DeleteIcon
  //                     className="text-red-500 cursor-pointer"
  //                     onClick={() => handleDelete(order?._id)}
  //                   />
  //                 </td> */}
  //               </tr>

  //               {/* Expandable Products */}
  //               {openOrder === order?._id && (
  //                 <tr className="border-b bg-gray-50">
  //                   <td className="!px-4 !py-2" colSpan={13}>
  //                     <div className="max-h-64 overflow-y-auto border border-gray-200 rounded">
  //                       <table className="min-w-full text-sm text-left text-gray-700">
  //                         <thead className="bg-gray-200 text-xs uppercase sticky top-0 z-10">
  //                           <tr>
  //                             <th className="!px-3 !py-2">PRODUCT ID</th>
  //                             <th className="!px-3 !py-2">TITLE</th>
  //                             <th className="!px-3 !py-2">IMAGE</th>
  //                             <th className="!px-3 !py-2">QTY</th>
  //                             <th className="!px-3 !py-2">PRICE</th>
  //                             <th className="!px-3 !py-2"> Total PRICE</th>

  //                           </tr>
  //                         </thead>
  //                         <tbody>
  //                           {order.products.map((product) => (
  //                             <tr
  //                               key={product.productId}
  //                               className="border-t"
  //                             >
  //                               <td className="!px-3 !py-2">
  //                                 {product.productId || 'N/A'}
  //                               </td>
  //                               <td className="!px-3 !py-2">
  //                                 {product.productTitle?.substr(0,60)}
  //                               </td>
  //                               <td className="!px-3 !py-2">
  //                                 <img
  //                                   src={product.images}
  //                                   alt={product.productTitle}
  //                                   className="w-10 h-10 rounded-full"
  //                                 />
  //                               </td>
  //                               <td className="!px-3 !py-2">
  //                                 {product.quantity}
  //                               </td>
  //                               <td className="!px-3 !py-2">
  //                                 {product.price}
  //                               </td>
  //                                <td className="!px-3 !py-2">
  //                                 {product.subTotal || product.price}
  //                               </td>
  //                             </tr>
  //                           ))}
  //                         </tbody>
  //                       </table>
  //                     </div>
  //                   </td>
  //                 </tr>
  //               )}
  //             </React.Fragment>
  //           ))}
  //         </tbody>
  //       </table>
  //       {
  //         // orderData?.totalPages > 1 && 
  //         <div className="flex items-center justify-center !mt-10 !pb-5">
  //           <Pagination
  //           color="primary"
  //           showFirstButton showLastButton
  //           count={orderData?.totalPages}
  //           page={pageOrder}
  //           onChange={(e, value)=> setPageOrder(value)}
  //           />
  //         </div>
  //       }
  //     </div>
  //   </section>
  // );

 return (
    <section className="bg-white shadow-md !p-6 !mt-8 rounded-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">
          Recent Orders
        </h3>

        <TextField
          variant="outlined"
          size="small"
          placeholder="Search orders..."
          inputRef={searchInp}
          value={searchQuery}
          onChange={onChangeInput}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            sx: { borderRadius: "8px" },
          }}
          fullWidth
          sx={{ maxWidth: "300px" }}
        />
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-xs uppercase sticky top-0 z-10">
            <tr>
              <th className="!px-4 !py-3"></th>
              <th className="!px-4 !py-3">Order ID</th>
              <th className="!px-4 !py-3">Payment ID</th>
              <th className="!px-4 !py-3">Name</th>
              <th className="!px-4 !py-3">Phone</th>
              <th className="!px-4 !py-3">Address</th>
              <th className="!px-4 !py-3">Pincode</th>
              <th className="!px-4 !py-3">Total</th>
              <th className="!px-4 !py-3">Email</th>
              <th className="!px-4 !py-3">User ID</th>
              <th className="!px-4 !py-3">Status</th>
              <th className="!px-4 !py-3">Date</th>
              <th className="!px-4 !py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {orderData?.length > 0 ? (
              orderData.map((order) => (
                <React.Fragment key={order?._id}>
                  {/* Parent Row */}
                  <tr className="border-b hover:bg-gray-50 transition-all">
                    <td className="!px-4 !py-2 text-center">
                      <Button
                        onClick={() => handleToggleOrder(order?._id)}
                        className="!rounded-full"
                        size="small"
                      >
                        {openOrder === order?._id ? (
                          <KeyboardArrowUpIcon />
                        ) : (
                          <KeyboardArrowDownIcon />
                        )}
                      </Button>
                    </td>

                    <td className="!px-4 !py-3 break-all">
                      {order?._id || "N/A"}
                    </td>
                    <td className="!px-4 !py-3 break-all">
                      {order?.paymentId || "Cash On Delivery"}
                    </td>
                    <td className="!px-4 !py-3">{order?.userId?.name || "N/A"}</td>
                    <td className="!px-4 !py-3">{order?.userId?.mobile || "N/A"}</td>

                    {/* Address */}
                    <td className="!px-4 !py-3 whitespace-pre-wrap">
                      <span className="bg-gray-200 text-xs !px-2 !py-0.5 rounded-sm">
                        {order.delivery_address?.addressType || "N/A"}
                      </span>
                      <br />
                      <span className="text-gray-600 text-xs block truncate">
                        {order.delivery_address?.address_line || "N/A"}
                      </span>
                      <span className="text-gray-600 text-xs block truncate">
                        {order.delivery_address?.landMark || ""}
                      </span>
                      <span className="text-gray-600 text-xs block truncate">
                        {order.delivery_address?.city || ""},{" "}
                        {order.delivery_address?.country || ""}
                      </span>
                    </td>

                    <td className="!px-4 !py-3">{order.delivery_address?.pincode || "N/A"}</td>
                    <td className="!px-4 !py-3 font-medium text-gray-800">
                      Rs. {order?.totalAmt?.toLocaleString() || 0}
                    </td>
                    <td className="!px-4 !py-3">{order?.userId?.email || "N/A"}</td>
                    <td className="!px-4 !py-3 break-all">{order?.userId?._id || "N/A"}</td>

                    {/* Order Status */}
                    <td className="!px-4 !py-3">
                      <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
                        <Select
                          value={order?.order_status || "pending"}
                          onChange={(e) => handleStatusChange(order?._id, e.target.value)}
                        >
                          <MenuItem value="pending">Pending</MenuItem>
                          <MenuItem value="confirm">Confirm</MenuItem>
                          <MenuItem value="shipped">Shipped</MenuItem>
                          <MenuItem value="delivered">Delivered</MenuItem>
                          <MenuItem value="cancelled">Cancelled</MenuItem>
                        </Select>
                      </FormControl>
                    </td>

                    {/* Date */}
                    <td className="!px-4 !py-3">
                      {new Date(order?.createdAt).toLocaleDateString() || "N/A"}
                    </td>

                    {/* Delete Action */}
                    <td className="!px-4 !py-3 text-center">
                      <Button
                        color="error"
                        size="small"
                        variant="outlined"
                        onClick={() => handleDelete(order?._id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>

                  {/* Expandable Product Section */}
                  {openOrder === order?._id && (
                    <tr className="bg-gray-50 transition-all">
                      <td colSpan={13} className="!px-4 !py-3">
                        <div className="max-h-64 overflow-y-auto border border-gray-200 rounded-lg">
                          <table className="min-w-full text-sm text-gray-700">
                            <thead className="bg-gray-200 text-xs uppercase sticky top-0">
                              <tr>
                                <th className="!px-3 !py-2">Product ID</th>
                                <th className="!px-3 !py-2">Title</th>
                                <th className="!px-3 !py-2">Image</th>
                                <th className="!px-3 !py-2">Qty</th>
                                <th className="!px-3 !py-2">Price</th>
                                <th className="!px-3 !py-2">Total</th>
                              </tr>
                            </thead>
                            <tbody>
                              {order?.products?.length > 0 ? (
                                order.products.map((product, i) => (
                                  <tr key={i} className="border-t">
                                    <td className="!px-3 !py-2 break-all">
                                      {product?.productId || "N/A"}
                                    </td>
                                    <td className="!px-3 !py-2 truncate max-w-[200px]">
                                      {product?.productTitle?.slice(0, 60) || "N/A"}
                                    </td>
                                    <td className="!px-3 !py-2">
                                      <img
                                        src={product?.images}
                                        alt={product?.productTitle}
                                        className="w-10 h-10 rounded-md object-cover"
                                      />
                                    </td>
                                    <td className="!px-3 !py-2">{product?.quantity || 0}</td>
                                    <td className="!px-3 !py-2">
                                      Rs. {product?.price?.toLocaleString() || 0}
                                    </td>
                                    <td className="!px-3 !py-2 font-medium">
                                      Rs. {(product?.subTotal || product?.price)?.toLocaleString()}
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td colSpan={6} className="text-center !py-4 text-gray-500">
                                    No products found.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td colSpan={13} className="text-center !py-6 text-gray-500">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-center !mt-8 !pb-6">
          <Pagination
            color="primary"
            showFirstButton
            showLastButton
            count={orderData?.totalPages || 1}
            page={pageOrder}
            onChange={(e, value) => setPageOrder(value)}
          />
        </div>
      </div>
    </section>
  );

};

export default OrdersSection;
