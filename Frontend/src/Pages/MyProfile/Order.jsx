 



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
const [address, setAddress] = useState("")
  
const getOrder = async (params) => {
  try {
    setLoading(true);
  await  getData('/api/order/orderList').then((res) => {
      setOrders(res?.data || []);
      setLoading(false);
    })
  } catch (error) {
    setLoading(false)
     console.error(`error in order ${error}`)
  }
}
   
  useEffect(() => {
    // setLoading(true);
    // Use the actual getData function from props/context if available, otherwise the mock
     getOrder()
    // getData('/api/order/orderList').then((res) => {
    //   setOrders(res?.data || []);
    //   setLoading(false);
    // }).catch(() => setLoading(false));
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
                  <td className="!px-4 !py-3">{order?.payment_status || "Cash On Delivery"  }</td>
                  <td className="!px-4 !py-3">{order?.userId?.name || 'N/A'}</td>
                  <td className="!px-4 !py-3">{order.delivery_address?.mobile || 'N/A'}</td>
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
