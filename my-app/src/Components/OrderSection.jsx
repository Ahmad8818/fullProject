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
import { useContext } from "react";
import { myContext } from "../App";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { getData ,editData} from "../utils/api";
import CircularProgress from '@mui/material/CircularProgress';

const OrdersSection = () => {
  const context = useContext(myContext)
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState("");
  const [openOrder, setOpenOrder] = useState(null);
const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]); // Use mockOrders for testing, or an empty array
  const [pageOrder, setPageOrder] = useState(1)
  const [perPage] = useState(5); // Set how many items you wa it's limit
    const [currentPage, setCurrentPage] = useState(1);
  
  const [orderStatus, setOrderStatus] = useState(''); // Use mockOrders for testing, or an empty array
const [totalOrdersData, setTotalOrdersData] = useState([])
const [orderData, setOrderData] = useState([])
const [totalPages, setTotalPages] = useState(1);

  const searchInp = useRef();
  const fetchOrders = async (page = 1) => {
    setLoading(true);
    try {
      // Note: We use the limit from your backend logic (5)
      const res = await getData(`/api/order/orderList?page=${page}&perPage=${perPage}`);
      if (res?.error === false) {
        setOrderData(res.data || []);
        // Make sure your backend sends 'totalPages'
        setTotalPages(res.totalPages || 1); 
         setCurrentPage(res.page);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };
  //todo:test
  useEffect(() => {
//   const fetchOrders = async () => {
//     setLoading(true);
//     try {
//       // Fetch paginated orders
//       const res = await getData(`/api/order/orderList?page=${pageOrder}&limit=5`);
//       if (res?.error === false) {
//     setOrderData(res.data || []);
//     setTotalPages(res.totalPages || 1); // Get this from your backend controller
// }
//       setOrders(res?.data || []);
//       setOrderData(res?.data || []);

//       // Fetch all orders for total count
//       const totalRes = await getData(`/api/order/orderList`);
//       if (totalRes?.error === false) {
//         setTotalOrdersData(totalRes.data || []);
//       }
//     } catch (error) {
//       console.error("Error fetching orders:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

  fetchOrders(1);
}, [orderStatus, pageOrder]);

 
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
//todo:test
const handleStatusChange = async (orderId, newStatus) => {
  // Optimistically update the UI
  setOrderData((prevOrders) =>
    prevOrders.map((order) =>
      order._id === orderId ? { ...order, order_status: newStatus } : order
    )
  );

  const payload = {
    id: orderId,
    order_status: newStatus,
  };

  try {
    const res = await editData(`/api/order/updateOrderStatus/${orderId}`, payload);
    
    if (res?.data?.error === false) {
      context?.alertBox("success", res.data.message || "Status updated successfully");
    } else {
     fetchOrders(); 
      context?.alertBox("error", res?.data?.message || "Failed to update status");
    }
  } catch (error) {
     fetchOrders();      
    console.error("Error updating order status:", error);
    context?.alertBox("error", "Something went wrong while updating status");
  }
};
// const handleStatusChange = async (orderId, newStatus) => {
//   // 1. Helper function to update the status in any array
//   const updateArray = (arr) =>
//     arr.map((order) =>
//       order._id.toString() === orderId.toString()
//         ? { ...order, order_status: newStatus }
//         : order
//     );

//   // 2. Optimistically update ALL states to prevent search/pagination sync issues
//   // setOrders((prev) => updateArray(prev));
//   setOrders((prev) => updateArray(prev));
//   setTotalOrdersData((prev) => updateArray(prev));

//   try {
//     const res = await editData(`/api/order/updateOrderStatus/${orderId}`, {
//       order_status: newStatus,
//     });

//     // Handle different response formats
//     const isSuccess = res?.success || res?.data?.error === false || res?.status === 200;

//     if (isSuccess) {
//       context?.alertBox("success", "Status updated successfully");
//     } else {
//       // If server fails, we actually need to re-fetch to be safe
//       fetchOrders(); 
//       context?.alertBox("error", "Server update failed");
//     }
//   } catch (error) {
//     console.error("Error:", error);
//     fetchOrders(); // Re-fetch on error to revert UI
//     context?.alertBox("error", "Network error");
//   }
// };
 
const onChangeInput = (e)=>{
  setSearchQuery(e.target.value);
  if(searchInp.current.value === ''){
    console.log('a')
    setPageOrder(1)
  }
}
  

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
                      {order?.payment_status  || "Cash On Delivery"}
                    </td>
                    <td className="!px-4 !py-3">{order?.userId?.name || "N/A"}</td>
                    <td className="!px-4 !py-3">{order.delivery_address?.mobile || "N/A"}</td>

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
                  <CircularProgress color="inherit" size={40}/>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-center !mt-8 !pb-6">
          <Pagination 
              count={totalPages} 
              page={currentPage} 
              onChange={(event, value) => fetchOrders(value)} 
              color="primary"
              variant="outlined" 
              shape="rounded" 
            />
          {/* <Pagination
            color="primary"
            showFirstButton
            showLastButton
            count={totalPages }
            page={currentPage}
            onChange={(e, value) => setPageOrder(value)}
          /> */}
          
        </div>
      </div>
    </section>
  );

};

export default OrdersSection;
