import React, { useContext, useEffect, useState } from 'react';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { myContext } from '../../App';
import { useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import { postData ,getData, deleteData } from '../../utils/api';
import { Button } from '@mui/material';

const Address = () => {
  
  
  const context = useContext(myContext)
   useEffect(()=>{
    if(context?.userData?._id !== "" && context?.userData?._id !== undefined){
      getData(`/api/address/get?userId=${context?.userData?._id}`).then((res)=>{
        setAddresses(res.address);
      })
      
    }
    else{
      setAddresses([]);
    }
  },[context?.userData?._id])
  const [isLoading, setIsLoding] = useState(false);
  const navigate = useNavigate();
  const [phone, setPhone] = useState('')
  const [addresses, setAddresses] = useState([]);
    

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null); // State to track which address is being edited
  const [newAddress, setNewAddress] = useState({ // Used for both add and edit
    address_line: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
    mobile:'',
    status: true,
    userId:context?.userData?._id,
    // selected:false
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAddress(prev => ({ ...prev, [name]: value }));
  };

  

const handleAddAddress = () => {
  if (
    newAddress.address_line &&
    // newAddress.street &&
    newAddress.city &&
    newAddress.state &&
    newAddress.pincode &&
    newAddress.country
  ) {
    setIsLoding(true);
    postData('/api/address/addAddress', newAddress, { withCredentials: true })
      .then((res) => {
        if (res?.error !== true) {
          context.alertBox('success', res?.message);
          // re-fetch addresses from DB to keep them in sync
          return getData(`/api/address/get?userId=${context?.userData?._id}`);
        } else {
          context.alertBox('error', res?.message || 'Failed to save address');
        }
      })
      .then((res) => {
        if (res?.data?.address) setAddresses(res.address);
      })
      .finally(() => {
        setIsLoding(false);
        setShowAddForm(false);
        setNewAddress({
          address_line: '',
          // street: '',
          city: '',
          state: '',
          pincode: '',
          country: '',
          mobile: '',
          status: true,
          userId: context?.userData?._id,
        });
      });
      navigate("/")
  } else {
    context.alertBox('error', 'Please fill in all address fields.');
  }
};

  const handleEditClick = (address) => {
    setEditingAddressId(address.id);
    setNewAddress(address); // Pre-fill the form with the address data
    setShowAddForm(false); // Hide add form if it's open
  };

  const handleUpdateAddress = () => {
    getData(`/api/address/get?userId=${context?.userData?._id}`).then((res)=>{
        setAddresses(res.address);
      })
    if (newAddress.address_line && newAddress.street && newAddress.city && newAddress.state && newAddress.pincode && newAddress.country ) {
       
      setAddresses(prev =>
        prev.map(addr => (addr.id === editingAddressId ? { ...newAddress } : addr))
      );
      setEditingAddressId(null); // Exit edit mode
      setNewAddress({ // Clear form
    address_line: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
    mobile:'',
    status: true,
    userId:'',
    // selected:false
      });
    } else {
      context.alertBox('Please fill all  address fields.'); // Replace with custom modal
    }
  };

  const handleCancelEdit = () => {
    setEditingAddressId(null);
    setNewAddress({ // Clear form
    address_line: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
    mobile:'',
    status:false,
    userId:'',
    // selected:false
    });
  };

  const handleDeleteAddress = (id) => {
    deleteData(`/api/address/deleteAddress/${id}`).then((res)=>{
getData(`/api/address/get?userId=${context?.userData?._id}`).then((res)=>{
        setAddresses(res.address);
      })
    })
    // setAddresses(prev => prev.filter(address => address.id !== id));
    // if (editingAddressId === id) { // If the deleted address was being edited, clear the form
    //   handleCancelEdit();
    // }
  };

  return (
    <div className="bg-white !p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold text-gray-800 !mb-4">My Addresses</h3>

      {/* Add New Address Button */}
      {!editingAddressId && ( // Only show add button if not editing
        <button
          onClick={() => setShowAddForm(!showAddForm)}
         className="!mb-6 w-full !px-4 !py-5 bg-[#E7F3F9] text-[#000000bb] rounded-lg shadow-md hover:bg-[#d4e6f0]
         transition-colors duration-200 flex items-center justify-center border border-dashed border-[#549cc0] "
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          {showAddForm ? 'Cancel Add Address' : 'Add New Address'}
        </button>
      )}


      {/* Add/Edit Address Form */}
      {(showAddForm || editingAddressId) && (
        <div className="!mb-6 !p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h4 className="text-lg font-semibold text-gray-800 !mb-3">
            {editingAddressId ? 'Edit Address' : 'Add New Address'}
          </h4>
          <div onSubmit={handleAddAddress} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="address_line"
              placeholder="Address Name (e.g., Home, Work)"
              className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.address_line}
              onChange={handleInputChange}
            />
            
            <input
              type="text"
              name="city"
              placeholder="City"
              className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.city}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="state"
              placeholder="State/Province"
              className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.state}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="pincode"
              placeholder="Zip/Postal Code"
              className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.pincode}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="country"
              placeholder="Country"
              className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.country}
              onChange={handleInputChange}
            />
             
                 
            <PhoneInput
              defaultCountry="pk"
                value={phone}
                disabled = {isLoading === true ? true: false}
                onChange={(phone) => { 
                setPhone(phone);
                setNewAddress((prevState)=>(
               {
                ...prevState,
                mobile:phone
                  }
                ) )
                    }
                    }
               />

               
          </div>
          <div className="flex !space-x-2 !mt-4">
            {editingAddressId ? (
              <>
                <Button
                  onClick={handleUpdateAddress}
                  className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg shadow-md hover:!bg-green-700 transition-colors duration-200"
                >
                  Save Changes
                </Button>
                <Button
                  onClick={handleCancelEdit}
                  className="!px-4 !py-2 !bg-gray-300 !text-gray-800 rounded-lg shadow-md hover:!bg-gray-400 transition-colors duration-200"
                >
                  Cancel
                </Button>
              </>
            ) : (
              <Button
                onClick={handleAddAddress}
                className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg shadow-md hover:!bg-green-700 transition-colors duration-200"
              >
                Save Address
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Display Addresses */}
      {addresses?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <div key={address?._id} className="bg-gray-50 !p-4 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex justify-between items-start !mb-2">
                <h4 className="text-lg font-semibold text-gray-800">{address?.address_line}</h4>
                <div className="!flex !space-x-2">
                  <button
                    onClick={() => handleEditClick(address)}
                    className="!text-blue-500 hover:!text-blue-700 transition-colors duration-200"
                    title="Edit Address"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDeleteAddress(address?._id)}
                    className="!text-red-500 hover:!text-red-700 transition-colors duration-200"
                    title="Delete Address"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
              <p className="text-gray-600">{address?.mobile}</p>
              <p className="text-gray-600">{address?.city}, {address?.state} {address?.pincode}</p>
              <p className="text-gray-600">{address?.country}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center !py-4">No addresses saved yet.</p>
      )}
    </div>
  );
};

export default Address;



// import React, { useContext, useEffect, useState } from "react";
// import { PhoneInput } from "react-international-phone";
// import "react-international-phone/style.css";
// import { myContext } from "../../App";
// import { useNavigate } from "react-router-dom";
// import CircularProgress from "@mui/material/CircularProgress";
// import { postData, getData } from "../../utils/api";

// const Address = () => {
//   const context = useContext(myContext);
//   const navigate = useNavigate();

//   const [addresses, setAddresses] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [phone, setPhone] = useState("");
//   const [newAddress, setNewAddress] = useState({
//     address_line: "",
//     street: "",
//     city: "",
//     state: "",
//     pincode: "",
//     country: "",
//     mobile: "",
//     status: true,
//     userId: "",
//   });

//   // ✅ Fetch addresses when user is available
//   useEffect(() => {
//     if (context?.userData?._id) {
//       fetchAddresses();
//     }
//   }, [context?.userData?._id]);

//   const fetchAddresses = async () => {
//     try {
//       setIsLoading(true);
//       const res = await getData(`/api/address/get?userId=${context.userData._id}`);
//       console.log("Fetched Addresses:", res?.data?.address);
//       setAddresses(res?.data?.Address || []);
//     } catch (err) {
//       console.error("Error fetching addresses:", err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewAddress((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleAddAddress = async () => {
//     if (
//       !newAddress.address_line ||
//       !newAddress.street ||
//       !newAddress.city ||
//       !newAddress.state ||
//       !newAddress.pincode ||
//       !newAddress.country
//     ) {
//       return context.alertBox("error", "Please fill in all address fields.");
//     }

//     try {
//       setIsLoading(true);
//       const res = await postData("/api/address/addAddress", {
//         ...newAddress,
//         userId: context.userData._id,
//       });

//       if (res?.error) {
//         return context.alertBox("error", res?.message || "Failed to add address");
//       }

//       context.alertBox("success", res?.data?.message);
//       await fetchAddresses(); // ✅ Refresh address list
//       setShowAddForm(false);
//       setNewAddress({
//         address_line: "",
//         street: "",
//         city: "",
//         state: "",
//         pincode: "",
//         country: "",
//         mobile: "",
//         status: true,
//         userId: "",
//       });
//     } catch (err) {
//       console.error("Error adding address:", err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white !p-6 rounded-lg shadow-md">
//       <h3 className="text-2xl font-bold text-gray-800 !mb-4">My Addresses</h3>

//       {/* Add Button */}
//       <button
//         onClick={() => setShowAddForm(!showAddForm)}
//         className="!mb-6 w-full !px-4 !py-5 bg-[#E7F3F9] text-[#000000bb] rounded-lg shadow-md hover:bg-[#d4e6f0] transition-colors duration-200 flex items-center justify-center border border-dashed border-[#549cc0]"
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//         </svg>
//         {showAddForm ? "Cancel Add Address" : "Add New Address"}
//       </button>

//       {/* Add Address Form */}
//       {showAddForm && (
//         <div className="!mb-6 !p-4 border border-gray-200 rounded-lg bg-gray-50">
//           <h4 className="text-lg font-semibold text-gray-800 !mb-3">Add New Address</h4>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input type="text" name="address_line" placeholder="Address Name" value={newAddress.address_line} onChange={handleInputChange} className="!p-2 border border-gray-300 rounded-lg" />
//             <input type="text" name="street" placeholder="Street" value={newAddress.street} onChange={handleInputChange} className="!p-2 border border-gray-300 rounded-lg" />
//             <input type="text" name="city" placeholder="City" value={newAddress.city} onChange={handleInputChange} className="!p-2 border border-gray-300 rounded-lg" />
//             <input type="text" name="state" placeholder="State" value={newAddress.state} onChange={handleInputChange} className="!p-2 border border-gray-300 rounded-lg" />
//             <input type="text" name="pincode" placeholder="Zip/Postal Code" value={newAddress.pincode} onChange={handleInputChange} className="!p-2 border border-gray-300 rounded-lg" />
//             <input type="text" name="country" placeholder="Country" value={newAddress.country} onChange={handleInputChange} className="!p-2 border border-gray-300 rounded-lg" />
//             <PhoneInput defaultCountry="pk" value={phone} onChange={(val) => { setPhone(val); setNewAddress((prev) => ({ ...prev, mobile: val })); }} />
//           </div>
//           <button onClick={handleAddAddress} className="mt-4 w-full !px-4 !py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition-colors duration-200">
//             {isLoading ? <CircularProgress size={20} color="inherit" /> : "Save Address"}
//           </button>
//         </div>
//       )}

//       {/* Address List */}
//       {isLoading ? (
//         <div className="text-center py-6">
//           <CircularProgress />
//         </div>
//       ) : addresses.length > 0 ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {addresses.map((address) => (
//             <div key={address._id} className="bg-gray-50 !p-4 rounded-lg border border-gray-200 shadow-sm">
//               <h4 className="text-lg font-semibold text-gray-800">{address.address_line}</h4>
//               <p className="text-gray-600">{address.street}</p>
//               <p className="text-gray-600">
//                 {address.city}, {address.state} {address.pincode}
//               </p>
//               <p className="text-gray-600">{address.country}</p>
//               <p className="text-gray-600">{address.mobile}</p>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p className="text-gray-600 text-center !py-4">No addresses saved yet.</p>
//       )}
//     </div>
//   );
// };

// export default Address;
