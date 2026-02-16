import React, { useContext, useEffect, useState } from 'react';
import AddAddress from './AddAddress';
import { IoClose } from "react-icons/io5";
import Drawer from '@mui/material/Drawer';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { myContext } from '../../App';
import { useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import { postData, getData, deleteData, editData, deleteAllData } from '../../utils/api';
import { Button} from '@mui/material';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
const VITE_APP_RAZORPAY_KEY_ID = import.meta.env.VITE_APP_RAZORPAY_KEY_ID;
const VITE_APP_RAZORPAY_KEY_SECRET = import.meta.env.VITE_APP_RAZORPAY_KEY_SECRET;
// Main App component
const index = () => {
    const context = useContext(myContext);
    const navigate = useNavigate();
    const [addresses, setAddresses] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingAddressId, setEditingAddressId] = useState(null);
    const [addressType, setAddressType] = useState("")
    const [isChecked, setIsChecked ] = useState(0)
    const [selectedAddress, setSelectedAddress] = useState("")
    const [totalamount, setTotalAmount] = useState()
    const [newAddress, setNewAddress] = useState({
      address_line: '',
      city: '',
      state: '',
      pincode: '',
      country: '',
      mobile: '',
      userId: '',
      addressType:'',
      landMark:'',
    });
   const [openAddressPannel, setOpenAddressPannel] = useState(false)

  
  const toggleAddressPannel = (newOpen) => () => {
    setOpenAddressPannel(newOpen);
  };
  //  Fetch addresses on load
  // useEffect(() => {
  //   if (context?.userData?._id) {
  //     getData(`/api/address/get?userId=${context?.userData?._id}`).then((res) => {
  //        const addrList = res?.address || [];
  //     setAddresses(addrList);
  //       // setAddresses(res?.address || []);
  //       if (addrList.length > 0) {
  //       setSelectedAddress(addrList[0]._id);
  //       setIsChecked(0); // first radio checked
  //     }
  //     });
  //   }
    
  //   // setSelectedAddress(Array.isArray.context?.userData?.address_details[0]?._id)
  //   getData(`/api/order/orderList`).then((res)=>{
  //     console.log(res)
  //   })
  // }, [context?.userData?._id]);
  useEffect(() => {
  const fetchData = async () => {
    try {

      if (context?.userData?._id) {
        const res = await getData(`/api/address/get?userId=${context?.userData?._id}`);
        
        const addrList = res?.address || [];
        setAddresses(addrList);

        if (addrList.length > 0) {
          setSelectedAddress(addrList[0]._id);
          setIsChecked(0); // first radio checked
        }
      }

      // Fetch order list
      const orderRes = await getData(`/api/order/getMyOrder`);
      console.log(orderRes);

    } catch (error) {
      console.error("Error inside useEffect:", error);
    }
  };

  fetchData();
}, [context?.userData?._id ]);

 

useEffect(() => {
   if (!Array.isArray(context?.cartData)) return;

  const total = context.cartData.length !== 0
    ? context?.cartData
        .map(item => parseInt(item?.price) * item?.quantity)
        .reduce((total, value) => total + value, 0)
    : 0;

  const formattedTotal = total.toLocaleString('en-US', {
    style: 'currency',
    currency: 'PKR',
  });

  setTotalAmount(formattedTotal);
  // localStorage.setItem('totalAmount', formattedTotal);
}, [context?.cartData]);

  //  Input Handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAddress((prev) => ({ ...prev, [name]: value }));
  };
  //  Add Address
  // const handleAddAddress = () => {
  //   if (
  //     newAddress.address_line &&
  //     newAddress.city &&
  //     newAddress.state &&
  //     newAddress.pincode &&
  //     newAddress.country &&
  //     newAddress.landMark &&
  //     newAddress.addressType &&
  //     newAddress.mobile
  //   ) {
  //     setIsLoading(true);
  //     postData('/api/address/addAddress', { ...newAddress, userId: context?.userData?._id })
  //       .then((res) => {
  //         if (res?.error !== true) {
  //           context.alertBox('success', res?.message);
  //           // setAddresses((prev) => [...prev, newAddress]);
  //           return getData(`/api/address/get?userId=${context?.userData?._id}`);
  //         } else {
  //           context.alertBox('error', res?.message || 'Failed to save address');
  //         }
  //       })
  //       .then((res) => {
  //         if (res?.address) {
  //           setAddresses(res.address);
  //         }
  //       })
  //       .finally(() => {
  //         setIsLoading(false);
  //         setShowAddForm(false);
  //         setNewAddress({
  //           address_line: '',
  //           city: '',
  //           state: '',
  //           pincode: '',
  //           country: '',
  //           mobile: '',
  //           landMark:'',
  //           addressType:'',
  //           userId: context?.userData?._id,
  //         });
  //       });
  //   } else {
  //     context.alertBox('error', 'Please fill in all address fields.');
  //   }
  // };

  //  Edit Address
  const handleEditClick = (address) => {
    setEditingAddressId(address._id);
    setNewAddress(address);
    setShowAddForm(false);
  };

  //  Update Address (Backend Call)
  // const handleUpdateAddress = () => {
  //   if (
  //     newAddress.address_line &&
  //     newAddress.city &&
  //     newAddress.state &&
  //     newAddress.pincode &&
  //     newAddress.landMark &&
  //     newAddress.addressType &&
  //     newAddress.mobile &&
  //     newAddress.country
  //   ) {
  //     setIsLoading(true);
  //     editData(`/api/address/update/${editingAddressId}`, newAddress, { withCredentials: true })
  //       .then((res) => {
  //         if (res?.error !== true) {
  //           context.alertBox('success', res?.message);
  //           return getData(`/api/address/get?userId=${context?.userData?._id}`);
  //         } else {
  //           context.alertBox('error', res?.message || 'Failed to update address');
  //         }
  //       })
  //       .then((res) => {
  //         if (res?.address) setAddresses(res.address);
  //       })
  //       .finally(() => {
  //         setIsLoading(false);
  //         setEditingAddressId(null);
  //         setNewAddress({
  //           address_line: '',
  //           city: '',
  //           state: '',
  //           pincode: '',
  //           country: '',
  //           mobile: '',            
  //           landMark:'',
  //           addressType:'',
  //           userId: context?.userData?._id,
  //         });
  //       });
  //   } else {
  //     context.alertBox('error', 'Please fill in all address fields.');
  //   }
  // };

  //  Cancel Edit
  const handleCancelEdit = () => {
    setEditingAddressId(null);
    setNewAddress({
      address_line: '',
      city: '',
      state: '',
      pincode: '',
      country: '',
      mobile: '',
      status: true,
      userId: context?.userData?._id,
    });
  };

  //  Delete Address
  // const handleDeleteAddress = (id) => {
  //   deleteData(`/api/address/deleteAddress/${id}`).then(() => {
  //     getData(`/api/address/get?userId=${context?.userData?._id}`).then((res) => {
  //       setAddresses(res.address);
  //     });
  //   });

  // };
const handleChangeAddressType = (e)=>{
setAddressType(e.target.value)
setNewAddress(()=>({
  ...newAddress,
  addressType: e.target.value
}))
}



// const checkout = (e)=>{
// e.preventDefault();
// // if (typeof window.Razorpay !== "function") {
// //       alert("Razorpay SDK not loaded. Please check your internet or script tag.");
// //       return;
// //     }
// var option = {
// Key:VITE_APP_RAZORPAY_KEY_ID,
// Key_secret:VITE_APP_RAZORPAY_KEY_SECRET,
// amount:parseInt(totalamount *100),
// currency:'PKR',
// order_receipt: 'order _receipt_' + context?.userData?.name,
// name:" send the payment owner name",
// description: 'for testing purpose',
// handler: function(res){
//   const paymentId = res.razorpay_payment_id;
//   const user = context?.userData;
//   const payload ={
//     userId:user?._id,
//     products: context?.cartData,
//     paymentId:paymentId,
//     payment_status:"COM[LETED",
//     delivery_address: selectedAddress,
//     totalAmt: totalamount,
//     date: new Date().toLocaleString("en-US",{
//       month: "short",
//       day:"2-digit",
//       year:"numeric"
//     })

//   };
//   // postData(`/api/order/create`, payload).then((res)=>{
//   //   context?.alertBox("success",res?.message);
//   //   if(res?.error === false){
//   //     deleteData(`/api/cart/emptyCart/${user?._id}`).then((res)=>{
//   //       context?.getCartItems();
//   //     })
//   //     navigate("/");
//   //   }else{
//   //     context?.alertBox("error",res?.message)
//   //   }
//   // })
// },
// // theme:{color:"#ff5252"},
// }
// // var pay = new window.Razorpay(option);
// // pay.open();
// }

 

// const checkout = async (e) => {
//   e.preventDefault();

//   if (!selectedAddress) {
//     context?.alertBox("error", "Please select or add a delivery address.");
//     return;
//   }

//   const cartItems = context?.cartData;
//   if (!cartItems || cartItems.length === 0) {
//     context?.alertBox("error", "Your cart is empty.");
//     return;
//   }

//   const user = context?.userData;
//   const numericTotal = Number(totalamount.replace(/[^\d.-]/g, ""));

//   const payload = {
//     products: {
//       name: `${user?.name || "Customer"}'s Order`,
//       images: cartItems[0]?.images,
//       price: numericTotal,
//     },
//   };

  

//   try {
//      localStorage.setItem(
//         "pendingOrder",
//         JSON.stringify({
//           userId: user._id,
//           products: cartItems,
//           paymentId: "", // empty for now
//           payment_status: "paid",
//           delivery_address: selectedAddress,
//           totalAmt: numericTotal,
//           date: new Date(),
//         })
//       );
//     const res = await postData("/api/order/stripe", payload);
//     if (res?.url) {
//       window.location.href = res.url; // redirect to Stripe Checkout
//     } else {
//       context?.alertBox("error", "Failed to start Stripe payment.");
//     }
//   } catch (error) {
//     console.error("Stripe Checkout Error:", error);
//     context?.alertBox("error", "Something went wrong with Stripe checkout.");
//   }
// };




// const checkout = (e, ind)=>{
// if(e.target.checked){
//   setIsChecked(ind)
//   setSelectedAddress(e.target.value)
// }
// }
// const cashOnDelivery = async (e)=>{
// const user = context?.userData;

//   if(context?.userData?.address_details?.length !==0 )
//     {
//   const numericTotal = Number(totalamount.replace(/[^\d.-]/g, ""));
//  const payload ={
//     userId:user?._id,
//     products: context?.cartData,
//     paymentId:'',
//     payment_status:"Cash On Delivery",
//     delivery_address: selectedAddress,
//     totalAmt: numericTotal,
//     date: new Date().toLocaleString("en-US",{
//       month: "short",
//       day:"2-digit",
//       year:"numeric"
//     })

//   };
//  await postData(`/api/order/create`, payload).then((res)=>{
//     if(res?.error === false){
//     context?.alertBox("success",res?.message);
//       deleteAllData(`/api/cart/emptyCart/${user?._id}`).then((res)=>{
//         context?.getCartItems();
//       })
//       navigate("/");
//     }
    
//     else{
//       context?.alertBox("error",'please add address First')
//     }
//   })
//   }else{
//     context?.alertBox("error","please Add address")
//   }

// }




//test api
// ADD ADDRESS

const handleChange = (e, index) => {
    setIsChecked(index);
    setSelectedAddress(e.target.value);
};
const handleAddAddress = async () => {
  if (
    newAddress.address_line &&
    newAddress.city &&
    newAddress.state &&
    newAddress.pincode &&
    newAddress.country &&
    newAddress.landMark &&
    newAddress.addressType &&
    newAddress.mobile
  ) {
    setIsLoading(true);
    try {
      const res = await postData('/api/address/addAddress', { ...newAddress, userId: context?.userData?._id });
// Inside handleAddAddress try block:
if (res?.error !== true) {
    context.alertBox('success', res?.message || "address save Successfully");
    const data = await getData(`/api/address/get?userId=${context?.userData?._id}`);
    if (data?.address) {
        setAddresses(data.address);
        // Automatically select the last added address
        const latestAddress = data.address[data.address.length - 1];
        setSelectedAddress(latestAddress._id);
        setIsChecked(data.address.length - 1);
    }
}
      // if (res?.error !== true) {
      //   context.alertBox('success', res?.message || "address save Successfully");
      //   const data = await getData(`/api/address/get?userId=${context?.userData?._id}`);
      //   if (data?.address) setAddresses(data.address);
      // }
       else {
        context.alertBox('error', res?.message || 'Failed to save address');
      }

    } catch (error) {
      console.error("Add Address Error:", error);
      context.alertBox('error', 'Something went wrong while adding address');
    } finally {
      setIsLoading(false);
      setShowAddForm(false);
      setNewAddress({
        address_line: '',
        city: '',
        state: '',
        pincode: '',
        country: '',
        mobile: '',
        landMark:'',
        addressType:'',
        userId: context?.userData?._id,
      });
    }
  } else {
    context.alertBox('error', 'Please fill in all address fields.');
  }
};

// UPDATE ADDRESS
const handleUpdateAddress = async () => {
  if (
    newAddress.address_line &&
    newAddress.city &&
    newAddress.state &&
    newAddress.pincode &&
    newAddress.landMark &&
    newAddress.addressType &&
    newAddress.mobile &&
    newAddress.country
  ) {
    setIsLoading(true);
    try {
      const res = await editData(`/api/address/update/${editingAddressId}`, newAddress, { withCredentials: true });

      if (res?.error !== true) {
        context.alertBox('success', res?.message);
        const data = await getData(`/api/address/get?userId=${context?.userData?._id}`);
        if (data?.address) setAddresses(data.address);
      } else {
        context.alertBox('error', res?.message || 'Failed to update address');
      }

    } catch (error) {
      console.error("Update Address Error:", error);
      context.alertBox('error', 'Something went wrong while updating address');
    } finally {
      setIsLoading(false);
      setEditingAddressId(null);
      setNewAddress({
        address_line: '',
        city: '',
        state: '',
        pincode: '',
        country: '',
        mobile: '',            
        landMark:'',
        addressType:'',
        userId: context?.userData?._id,
      });
    }
  } else {
    context.alertBox('error', 'Please fill in all address fields.');
  }
};

// DELETE ADDRESS
const handleDeleteAddress = async (id) => {
  try {
    await deleteData(`/api/address/deleteAddress/${id}`);
    const res = await getData(`/api/address/get?userId=${context?.userData?._id}`);
    if (res?.address) setAddresses(res.address);
  } catch (error) {
    console.error("Delete Address Error:", error);
    context.alertBox('error', 'Failed to delete address');
  }
};

// STRIPE CHECKOUT
const checkout = async (e) => {
  e.preventDefault();

  if (!selectedAddress) {
    context?.alertBox("error", "Please select or add a delivery address.");
    return;
  }

  const cartItems = context?.cartData;
  if (!cartItems || cartItems.length === 0) {
    context?.alertBox("error", "Your cart is empty.");
    return;
  }

  const user = context?.userData;
  const numericTotal = Number(totalamount.replace(/[^\d.-]/g, ""));

  const payload = {
    products: {
      name: `${user?.name || "Customer"}'s Order`,
      images: cartItems[0]?.images,
      price: numericTotal,
    },
  };

  try {
    localStorage.setItem(
      "pendingOrder",
      JSON.stringify({
        userId: user._id,
        products: cartItems,
        paymentId: "",
        payment_status: "paid",
        delivery_address: selectedAddress,
        totalAmt: numericTotal,
        date: new Date(),
      })
    );

    const res = await postData("/api/order/stripe", payload);

    if (res?.url) {
      window.location.href = res.url; // redirect to Stripe Checkout
    } else {
      context?.alertBox("error", "Failed to start Stripe payment.");
    }
  } catch (error) {
    console.error("Stripe Checkout Error:", error);
    context?.alertBox("error", "Something went wrong with Stripe checkout.");
  }
};

// CASH ON DELIVERY
const cashOnDelivery = async (e) => {
  e.preventDefault();

  const user = context?.userData;
if (!selectedAddress) {
    context?.alertBox("error", "Please select or add a cash delivery address.");
    return;
  }
   const cartItems = context?.cartData;
  if (!cartItems || cartItems.length === 0) {
    context?.alertBox("error", "Your cart is empty.");
    return;
  }
  // if (!user?.address_details?.length) {
  //   context?.alertBox("error", "Please add address");
  //   return;
  // }

  const numericTotal = Number(totalamount.replace(/[^\d.-]/g, ""));
  const payload = {
    userId: user?._id,
    products: context?.cartData,
    paymentId: '',
    payment_status: "Cash On Delivery",
    delivery_address: selectedAddress,
    totalAmt: numericTotal,
    date: new Date().toLocaleString("en-US", {
      month: "short",
      day:"2-digit",
      year:"numeric"
    })
  };

  try {
    const res = await postData(`/api/order/create`, payload);
    if(res?.error === false){
      context?.alertBox("success", res?.message);
      await deleteAllData(`/api/cart/emptyCart/${user?._id}`);
      context?.getCartItems();
      navigate("/");
    } else {
      context?.alertBox("error", "Please add address first");
    }
  } catch (error) {
    console.error("COD Error:", error);
    context?.alertBox("error", "Something went wrong during COD order");
  }
};

return (
  <>
    <div className="min-h-screen bg-gray-100 flex items-center justify-center !p-4 font-sans">
      {/* Changed <form> to <div> to prevent accidental submissions */}
      <div className="shadow-lg rounded-xl flex flex-col lg:flex-row w-full overflow-hidden">
        
        {/* Left Section: Select Delivery Address */}
        <div className="flex-1 bg-white !p-4 lg:!p-6 border-b lg:border-b-0 lg:border-r border-gray-200">
          <div className="flex w-full item-end justify-end !mb-4 ">
            <Button
              onClick={() => {
                setShowAddForm((prev) => !prev);
                setEditingAddressId(null);
              }}
              className="btn-org2 "
            >
              {showAddForm ? "Cancel Address" : "Add New Address"}
            </Button>
          </div>

          <>
            {(addresses?.length === 0 || showAddForm) && !editingAddressId ? (
              <div className="!mb-6 !p-4 border border-gray-200 rounded-lg bg-gray-50">
                <h4 className="text-lg font-semibold text-gray-800 !mb-3">Add New Address</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="address_line" placeholder="Address Title" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.address_line} onChange={handleInputChange} />
                  <input type="text" name="city" placeholder="City" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.city} onChange={handleInputChange} />
                  <input type="text" name="state" placeholder="State" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.state} onChange={handleInputChange} />
                  <input type="text" name="pincode" placeholder="Postal Code" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.pincode} onChange={handleInputChange} />
                  <input type="text" name="country" placeholder="Country" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.country} onChange={handleInputChange} />
                  <input type="text" name="landMark" placeholder="Landmark" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.landMark} onChange={handleInputChange} />
                  <PhoneInput defaultCountry="pk" value={newAddress?.mobile?.toString() || ""} onChange={(phone) => setNewAddress({ ...newAddress, mobile: phone })} />
                </div>

                <FormControl className="!mt-5">
                  <FormLabel>Address Type</FormLabel>
                  <RadioGroup row name="address-type" value={newAddress?.addressType} onChange={handleChangeAddressType}>
                    <FormControlLabel value="home" control={<Radio />} label="Home" />
                    <FormControlLabel value="office" control={<Radio />} label="Office" />
                  </RadioGroup>
                </FormControl>

                <div className="flex !space-x-2 !mt-4">
                  <Button onClick={handleAddAddress} disabled={isLoading} className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg">
                    {isLoading ? <CircularProgress size={20} color="inherit" /> : "Save Address"}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 overflow-y-scroll h-[76vh] ">
                  {addresses.map((address, ind) => (
                    <div
                      key={ind}
                      onClick={() => { setSelectedAddress(address._id); setIsChecked(ind); }}
                      className={`bg-gray-50 !p-4 rounded-lg border border-gray-200 shadow-sm cursor-pointer ${isChecked === ind && "!bg-[#fff2f2]"}`}
                    >
                      <Radio size="small" checked={isChecked === ind} value={address?._id} />
                      <span className="text-white font-medium bg-[#a0a0a0d8] rounded-sm !p-1">{address.addressType}</span>
                      <div className="flex justify-between items-start !mb-2 !mt-2">
                        <h4 className="text-lg font-semibold text-gray-800 !me-2">{address.address_line}</h4>
                        <div className="!flex !space-x-2">
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); handleEditClick(address); }}
                            className="!text-blue-500 hover:!text-blue-700"
                          >
                            ✏️
                          </button>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); handleDeleteAddress(address._id); }}
                            className="!text-red-500 hover:!text-red-700"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                      <p className="text-gray-600">{address.landMark}</p>
                      <p className="text-gray-600">{address.mobile}</p>
                      <p className="text-gray-600">{address.city}, {address.state} {address.pincode}</p>
                    </div>
                  ))}
                </div>

                {editingAddressId && (
                  <div className="!mt-6 !p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <h4 className="text-lg font-semibold text-gray-800 !mb-3">Edit Address</h4>
                    {/* ... (Your Edit form inputs) */}
                    {/* CASE 2 — There are addresses show list */}
{!editingAddressId ? (
  <div className="grid grid-cols-1 gap-4 overflow-y-scroll h-[76vh]">
    {addresses.map((address, ind) => (
      <div
        key={ind}
        onClick={() => { setSelectedAddress(address._id); setIsChecked(ind); }}
        className={`bg-gray-50 !p-4 rounded-lg border border-gray-200 shadow-sm cursor-pointer ${isChecked === ind && "!bg-[#fff2f2]"}`}
      >
        <div className="flex justify-between items-start">
           <Radio size="small" checked={isChecked === ind} value={address?._id} />
           <div className="!flex !space-x-2">
              <button type="button" onClick={(e) => { e.stopPropagation(); handleEditClick(address); }} className="!text-blue-500">✏️</button>
              <button type="button" onClick={(e) => { e.stopPropagation(); handleDeleteAddress(address._id); }} className="!text-red-500">🗑️</button>
           </div>
        </div>
        <span className="text-white font-medium bg-[#a0a0a0d8] rounded-sm !p-1">{address.addressType}</span>
        <h4 className="text-lg font-semibold text-gray-800 !mt-2">{address.address_line}</h4>
        <p className="text-gray-600">{address.city}, {address.state} {address.pincode}</p>
        <p className="text-gray-600">{address.mobile}</p>
      </div>
    ))}
  </div>
) : (
  /* CASE 3 — This is the missing Edit Form Inputs */
  <div className="!mb-6 !p-4 border border-gray-200 rounded-lg bg-gray-50">
    <h4 className="text-lg font-semibold text-gray-800 !mb-3">Edit Address</h4>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <input type="text" name="address_line" placeholder="Address Title" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.address_line} onChange={handleInputChange} />
      <input type="text" name="city" placeholder="City" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.city} onChange={handleInputChange} />
      <input type="text" name="state" placeholder="State" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.state} onChange={handleInputChange} />
      <input type="text" name="pincode" placeholder="Postal Code" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.pincode} onChange={handleInputChange} />
      <input type="text" name="country" placeholder="Country" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.country} onChange={handleInputChange} />
      <input type="text" name="landMark" placeholder="Landmark" className="!p-2 border border-gray-300 rounded-lg" value={newAddress.landMark} onChange={handleInputChange} />
      <PhoneInput defaultCountry="pk" value={newAddress?.mobile?.toString() || ""} onChange={(phone) => setNewAddress({ ...newAddress, mobile: phone })} />
    </div>

    <FormControl className="!mt-5">
      <FormLabel>Address Type</FormLabel>
      <RadioGroup row name="address-type" value={newAddress?.addressType} onChange={handleChangeAddressType}>
        <FormControlLabel value="home" control={<Radio />} label="Home" />
        <FormControlLabel value="office" control={<Radio />} label="Office" />
      </RadioGroup>
    </FormControl>

    <div className="flex !space-x-2 !mt-4">
      <Button onClick={handleUpdateAddress} disabled={isLoading} className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg shadow-md">
        {isLoading ? <CircularProgress size={20} color="inherit" /> : "Save Changes"}
      </Button>
      <Button onClick={handleCancelEdit} className="!px-4 !py-2 !bg-gray-300 !text-gray-800 rounded-lg">
        Cancel
      </Button>
    </div>
  </div>
)}
                    
                  </div>
                )}
              </>
            )}
          </>
        </div>

        {/* Right Section: Your Order */}
        <div className="flex-1 !p-6 lg:!p-10 bg-gray-50">
          <h2 className="text-2xl font-semibold text-gray-800 !mb-6">Your Order</h2>
          <div className="flex flex-col gap-5 h-[250px] overflow-y-scroll border-b border-gray-200 !pb-4 !mb-4">
            {context?.cartData?.map((item, ind) => (
              <div key={ind} className="flex items-center justify-between">
                <img src={item.images} alt={item?.name} className="w-20 h-20 rounded-lg" />
                <p className="font-medium text-gray-800">{item?.productTitle?.substr(0, 30)}...</p>
                <p className="font-medium text-gray-800">${item?.price}</p>
              </div>
            ))}
          </div>

          <div className="!space-y-4 !mt-8">
            {/* Added onClick={checkout} directly to the button */}
            <button
              type="button"
              onClick={checkout}
              className="w-full text-white font-bold !py-3 !px-4 rounded-lg shadow-md transition transform hover:scale-105"
              style={{ backgroundColor: "#646ede" }}
            >
              PAY WITH STRIPE
            </button>
            <button
              type="button"
              onClick={cashOnDelivery}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold !py-3 !px-4 rounded-lg shadow-md transition transform hover:scale-105"
            >
              CASH ON DELIVERY
            </button>
          </div>
        </div>
      </div>
    </div>

    <Drawer open={openAddressPannel} onClose={toggleAddressPannel(false)} anchor="right">
      <div className="w-[500px] flex flex-col">
        <div className="flex items-center justify-between !py-3 !px-4 border-b">
          <h1 className="text-[18px] font-[500]">Add Address</h1>
          <IoClose className="text-[25px] cursor-pointer" onClick={toggleAddressPannel(false)} />
        </div>
        <AddAddress />
      </div>
    </Drawer>
  </>
);

//   return (
//     <>
// <div  className=" min-h-screen bg-gray-100  flex  items-center justify-center !p-4 font-sans"> 
 
//  <form onSubmit={checkout}>   
//   <div className=" shadow-lg rounded-xl flex   flex-col lg:flex-row w-full  overflow-hidden">
//    {/* Left Section: Select Delivery Address */}
   
//    <div className="flex-1 bg-white !p-4 lg:!p-6 border-b lg:border-b-0 lg:border-r border-gray-200"> 
      
      
//       <div className="flex w-full item-end justify-end !mb-4 ">
     

//    <Button
//     onClick={() => {
//             setShowAddForm((prev) => !prev);
//             setEditingAddressId(null);
//           }}
//     className='btn-org2 '>
//     {showAddForm ? 'Cancel  Address' : 'Add New Address'}
//     </Button>
     
//    </div> 
// <>
//   {/*  CASE 1 — No addresses  show Add form by default */}
//     {(addresses?.length === 0 || showAddForm) && !editingAddressId ? (
//     <div className="!mb-6 !p-4 border border-gray-200 rounded-lg bg-gray-50">
//       <h4 className="text-lg font-semibold text-gray-800 !mb-3">Add New Address</h4>

//       {/*  Reuse your Add Address inputs */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <input type="text" name="address_line" placeholder="Address Title (Home, Work, etc.)"
//           className="!p-2 border border-gray-300 rounded-lg"
//           value={newAddress.address_line} onChange={handleInputChange} />

//         <input type="text" name="city" placeholder="City"
//           className="!p-2 border border-gray-300 rounded-lg"
//           value={newAddress.city} onChange={handleInputChange} />

//         <input type="text" name="state" placeholder="State"
//           className="!p-2 border border-gray-300 rounded-lg"
//           value={newAddress.state} onChange={handleInputChange} />

//         <input type="text" name="pincode" placeholder="Postal Code"
//           className="!p-2 border border-gray-300 rounded-lg"
//           value={newAddress.pincode} onChange={handleInputChange} />

//         <input type="text" name="country" placeholder="Country"
//           className="!p-2 border border-gray-300 rounded-lg"
//           value={newAddress.country} onChange={handleInputChange} />

//         <input type="text" name="landMark" placeholder="Landmark"
//           className="!p-2 border border-gray-300 rounded-lg"
//           value={newAddress.landMark} onChange={handleInputChange} />

//         <PhoneInput
//           defaultCountry="pk"
//           value={newAddress?.mobile?.toString() || ""}
//           onChange={(phone) => setNewAddress({ ...newAddress, mobile: phone })}
//           inputClassName="!w-full !border !rounded-md !p-2 !text-sm"
//         />
//       </div>

//       <FormControl className="!mt-5">
//         <FormLabel id="address-type-label">Address Type</FormLabel>
//         <RadioGroup
//           row
//           aria-labelledby="address-type-label"
//           name="address-type"
//           value={newAddress?.addressType}
//           onChange={handleChangeAddressType}
//         >
//           <FormControlLabel value="home" control={<Radio />} label="Home" />
//           {/* <FormControlLabel value="work" control={<Radio />} label="Work" /> */}
//           <FormControlLabel value="office" control={<Radio />} label="Office" />
//         </RadioGroup>
//       </FormControl>

//       <div className="flex !space-x-2 !mt-4">
//         <Button
//           onClick={handleAddAddress}
//           disabled={isLoading}
//           className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg shadow-md hover:!bg-green-700 transition-colors duration-200"
//         >
//           {isLoading ? <CircularProgress size={20} color="inherit" /> : 'Save Address'}
//         </Button>
//       </div>
//     </div>
//   ) : (
//     <>
//       {/*  CASE 2 — There are addresses  show list */}
//       <div className="grid grid-cols-0 md:grid-cols-0 gap-4 overflow-y-scroll h-[76vh] ">
//         {addresses.map((address, ind) => (
//           <div key={ind} 
//           className={ `bg-gray-50 !p-4 rounded-lg border border-gray-200 shadow-sm cursor-pointer ${isChecked === ind && '!bg-[#fff2f2]'}` }>
//             <Radio size='small'
//              onChange={(e)=>{handleChange(e, ind)}} 
//              checked={isChecked === ind  }
//              value={address?._id}
//              />
//             <span className="text-white font-medium bg-[#a0a0a0d8] rounded-sm !p-1">{address.addressType}</span>
//             <div className="flex justify-between items-start !mb-2 !mt-2">
//               <h4 className="text-lg font-semibold text-gray-800 !me-2">{address.address_line}</h4>
//               <div className="!flex !space-x-2">
//                 <button
//                   type='button'
//                   onClick={() => handleEditClick(address)}
//                   className="!text-blue-500 hover:!text-blue-700 transition-colors duration-200"
//                   title="Edit Address"
//                 >
                  
//                   ✏️
//                 </button>
//                 <button
//                   type='button'
//                   onClick={() => handleDeleteAddress(address._id)}
//                   className="!text-red-500 hover:!text-red-700 transition-colors duration-200"
//                   title="Delete Address"
//                 >
//                   🗑️
//                 </button>
//               </div>
//             </div>
//             <p className="text-gray-600">{address.landMark}</p>
//             <p className="text-gray-600">{address.mobile}</p>
//             <p className="text-gray-600">
//               {address.city}, {address.state} {address.pincode}
//             </p>
//             <p className="text-gray-600">{address.country}</p>
//           </div>
//         ))}
//       </div>

//       {/*  CASE 3 — Show Edit form when editing */}
//       {editingAddressId && (
//        <div className="!mb-6 !p-4 border border-gray-200 rounded-lg bg-gray-50">
//           <h4 className="text-lg font-semibold text-gray-800 !mb-3">
//             {editingAddressId ? 'Edit Address' : 'Add New Address'}
//           </h4>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input type="text" name="address_line" placeholder="Address Title (Home, Work, etc.)" className="!p-2 border border-gray-300 rounded-lg"
//               value={newAddress.address_line} onChange={handleInputChange} />

//             <input type="text" name="city" placeholder="City" className="!p-2 border border-gray-300 rounded-lg"
//               value={newAddress.city} onChange={handleInputChange} />

//             <input type="text" name="state" placeholder="State" className="!p-2 border border-gray-300 rounded-lg"
//               value={newAddress.state} onChange={handleInputChange} />

//             <input type="text" name="pincode" placeholder="Postal Code" className="!p-2 border border-gray-300 rounded-lg"
//               value={newAddress.pincode} onChange={handleInputChange} />

//             <input type="text" name="country" placeholder="Country" className="!p-2 border border-gray-300 rounded-lg"
//               value={newAddress.country} onChange={handleInputChange} />
             
//             <input type="text" name="landMark" placeholder="landMark" className="!p-2 border border-gray-300 rounded-lg"
//               value={newAddress.landMark} onChange={handleInputChange} />
//             <PhoneInput
//            defaultCountry="pk"
//             value={newAddress?.mobile?.toString() || ""}
//            onChange={(phone) => setNewAddress({ ...newAddress, mobile: phone })}
//            inputClassName="!w-full !border !rounded-md !p-2 !text-sm"
//              />

              

//           </div>
//        <FormControl className='!mt-5'>
//       <FormLabel id="demo-row-radio-buttons-group-label">Address Type</FormLabel>
//       <RadioGroup
//         row
//         aria-labelledby="demo-row-radio-buttons-group-label"
//         name="row-radio-buttons-group"
//         value={newAddress?.addressType}
//         onChange={handleChangeAddressType}
//       >
//         <FormControlLabel  value="home" control={<Radio />} label="Home" />
//         <FormControlLabel value="work" control={<Radio />} label="Work" />
//         <FormControlLabel value="office" control={<Radio />} label="Office" />
         
//       </RadioGroup>
//      </FormControl>
//           <div className="flex !space-x-2 !mt-4">
//             {editingAddressId ? (
//               <>
//                 <Button
//                   onClick={handleUpdateAddress}
//                   disabled={isLoading}
//                   className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg shadow-md hover:!bg-green-700 transition-colors duration-200"
//                 >
//                   {isLoading ? <CircularProgress size={20} color="inherit" /> : 'Save Changes'}
//                 </Button>
//                 <Button
//                   onClick={handleCancelEdit}
//                   className="!px-4 !py-2 !bg-gray-300 !text-gray-800 rounded-lg shadow-md hover:!bg-gray-400 transition-colors duration-200"
//                 >
//                   Cancel
//                 </Button>
//               </>
//             ) : (
//               <Button
//                 onClick={handleAddAddress}
//                 disabled={isLoading}
//                 className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg shadow-md hover:!bg-green-700 transition-colors duration-200"
//               >
//                 {isLoading ? <CircularProgress size={20} color="inherit" /> : 'Save Address'}
//               </Button>
//             )}
//           </div>
//         </div>
//       )}
//     </>
//   )}
// </>








//           </div>



//           {/* Right Section: Your Order */}
//           <div className="flex-1  !p-6 lg:!p-10 bg-gray-50"> 
//             <h2 className="text-2xl font-semibold text-gray-800 !mb-6">Your Order</h2> 

//             {/* Product Details */}
//             <div className="flex flex-col gap-5 h-[250px]  overflow-y-scroll  justify-between border-b border-gray-200 !pb-4 !mb-4 !pe-10 "> 
//              {Array.isArray(context?.cartData) && context.cartData.length > 0 ? (
//   context.cartData.map((item, ind) => (
//     <div key={ind} className="flex items-center justify-between">
//       <img
//         src={item.images}
//         alt={item?.name}
//         className="w-20 h-20 rounded-lg !mr-4"
//         onError={(e) => {
//           e.target.onerror = null;
//           e.target.src = "https://placehold.co/80x80/E0F2F7/2C5282?text=Image+Error";
//         }}
//       />
//       <div>
//         <p className="font-medium text-gray-800 ">{item?.productTitle.substr(0,40)+"..."}</p>
        
//         <p className="text-sm text-gray-500">Qty: {item?.quantity}</p>
//       </div>
//       <p className="font-medium text-gray-800">
//         {item?.price?.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
//       </p>
//     </div>
//   ))
// ) : (
//   <p className="text-gray-500 text-center">Your cart is empty.</p>
// )}

             
              
              
             
//             </div>
//               <div className="totalPayment flex items-end justify-end ">
//               <span className="font-semibold text-gray-800 text-[20px]  "> Total : <span className='text-[#ff5252]'>
//                  {(
//                     Array.isArray(context?.cartData) && context.cartData.length
//                       ? context?.cartData.map((item) => parseInt(item.price) * item.quantity).reduce((a, b) => a + b, 0)
//                       : 0
//                   ).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
//                 </span> </span>

//               </div>
//             {/* Payment Buttons */}
//             <div className="!space-y-4 !mt-8"> 
               
//               <button 
//               onClick={checkout}
//               type='button'
//               className="w-full text-white font-bold !py-3 !px-4 rounded-lg shadow-md transition duration-300 ease-in-out flex items-center justify-center transform hover:scale-105"
//               style={{
//               backgroundColor: "#646ede",
//               hover: "#5455c0" // optional darker shade for hover
//                     }}>

//                 PAY WITH STRIPE
//               </button>
//               <button 
//               onClick={cashOnDelivery}
//               type='button'
//               className="w-full bg-red-500 hover:bg-red-600 text-white font-bold !py-3 !px-4 rounded-lg shadow-md transition duration-300 ease-in-out flex items-center justify-center transform hover:scale-105">

//                 Cash On Delivery
//               </button>

//               {/* <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold !py-3 !px-4 rounded-lg
//                shadow-md transition duration-300 ease-in-out flex items-center justify-center transform hover:scale-102">
//                 <svg
//                   className="w-6 h-6 !mr-2" 
//                   viewBox="0 0 24 24"
//                   fill="currentColor"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M7.6 2.5h2.4C12.3 2.5 14 3.9 14 6.2c0 1.6-.8 2.8-2.3 3.5-.9.4-1.6.7-2.1.8-.5.1-.9.2-1.2.2H7.6V2.5zm1.5 13.9c-1.3 0-2.3-.5-2.8-1.5-.5-1-.5-2.2 0-3.2.5-1 1.5-1.5 2.8-1.5h.3c1.3 0 2.3.5 2.8 1.5.5 1 .5 2.2 0 3.2-.5 1-1.5 1.5-2.8 1.5h-.3zm12.3-7.2c-.1-.5-.3-.9-.6-1.3-.3-.4-.7-.7-1.1-.9-.4-.2-.9-.3-1.4-.3h-3.3c-.4 0-.7.1-1.1.3-.3.2-.6.4-.8.7-.2.3-.3.6-.3.9-.1.3-.1.6 0 .9.1.3.2.6.4.8.2.3.5.5.8.7.3.2.7.3 1.1.3h3.3c.5 0 .9-.1 1.4-.3.4-.2.8-.5 1.1-.9.3-.4.5-.8.6-1.3.1-.5.1-1 0-1.5zM12 0H1.9C.8 0 0 .8 0 1.9v16.2c0 1.1.8 1.9 1.9 1.9h20.2c1.1 0 1.9-.8 1.9-1.9V1.9C24 .8 23.2 0 22.1 0H12z" />
//                 </svg>
//                 PAY WITH PAYPAL
//               </button> */}
//             </div>
//           </div>
//         </div>
//   </form>
//       </div>




// <Drawer
//             open={openAddressPannel} 
//            onClose={toggleAddressPannel(false)}
//             anchor='right'
//             className='cartPannel'
//             >
//               <div className="  w-[500px] flex flex-col    ">
    
//      <div className="flex items-center justify-between  !py-3 !px-4 gap-3] 
//                 border-b border-[#0000003d] overflow-hidden ">
//                 <h1 className=' text-[18px] font-[500] '>Add Address  </h1>
//                  <IoClose className=' text-[25px] font-bold cursor-pointer '  onClick={toggleAddressPannel(false)} />
//                 </div>
    
//                 <AddAddress/>
             
//               </div>
               
           
//           </Drawer> 

//     </>

//   );
};
export default index;


 

 









