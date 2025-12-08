
import React, { useContext, useEffect, useState } from 'react';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { myContext } from '../../App';
import { useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import { postData, getData, deleteData, editData } from '../../utils/api';
import { Button } from '@mui/material';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
const Address = () => {
  const context = useContext(myContext);
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [phone, setPhone] = useState('');
  const [addressType, setAddressType] = useState("")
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

  // ✅ Fetch addresses on load
  // useEffect(() => {
  //   if (context?.userData?._id) {
  //     getData(`/api/address/get?userId=${context?.userData?._id}`).then((res) => {
  //       setAddresses(res?.address || []);
  //     });
  //   }
  // }, [context?.userData?._id]);

  // ✅ Input Handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAddress((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Add Address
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


//test
// 1️⃣ useEffect to fetch addresses
useEffect(() => {
  const fetchAddresses = async () => {
    try {
      if (context?.userData?._id) {
        const res = await getData(`/api/address/get?userId=${context?.userData?._id}`);
        setAddresses(res?.address || []);
      }
    } catch (error) {
      console.error("Error fetching addresses:", error);
      context?.alertBox("error", "Failed to fetch addresses");
    }
  };

  fetchAddresses();
}, [context?.userData?._id]);

// 2️⃣ Add new address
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

      if (res?.error !== true) {
        context.alertBox('success', res?.message);
        const data = await getData(`/api/address/get?userId=${context?.userData?._id}`);
        if (data?.address) setAddresses(data.address);
      } else {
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
        landMark: '',
        addressType: '',
        userId: context?.userData?._id,
      });
    }

  } else {
    context.alertBox('error', 'Please fill in all address fields.');
  }
};

// 3️⃣ Update address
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
        landMark: '',
        addressType: '',
        userId: context?.userData?._id,
      });
    }

  } else {
    context.alertBox('error', 'Please fill in all address fields.');
  }
};

// 4️⃣ Delete address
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


  return (
    <div className="bg-white !p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold text-gray-800 !mb-4">My Addresses</h3>

      {/* Add Button */}
      {!editingAddressId && (
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="!mb-6 w-full !px-4 !py-5 bg-[#E7F3F9] text-[#000000bb] rounded-lg shadow-md hover:bg-[#d4e6f0]
         transition-colors duration-200 flex items-center justify-center border border-dashed border-[#549cc0]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 !mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          {showAddForm ? 'Cancel Add Address' : 'Add New Address'}
        </button>
      )}

      {/* Add/Edit Form */}
      {(showAddForm || editingAddressId) && (
        <div className="!mb-6 !p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h4 className="text-lg font-semibold text-gray-800 !mb-3">
            {editingAddressId ? 'Edit Address' : 'Add New Address'}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="address_line" placeholder="Address Title (Home, Work, etc.)" className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.address_line} onChange={handleInputChange} />

            <input type="text" name="city" placeholder="City" className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.city} onChange={handleInputChange} />

            <input type="text" name="state" placeholder="State" className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.state} onChange={handleInputChange} />

            <input type="text" name="pincode" placeholder="Postal Code" className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.pincode} onChange={handleInputChange} />

            <input type="text" name="country" placeholder="Country" className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.country} onChange={handleInputChange} />
             
            <input type="text" name="landMark" placeholder="landMark" className="!p-2 border border-gray-300 rounded-lg"
              value={newAddress.landMark} onChange={handleInputChange} />
            <PhoneInput
           defaultCountry="pk"
            value={newAddress?.mobile?.toString() || ""}
           onChange={(phone) => setNewAddress({ ...newAddress, mobile: phone })}
           inputClassName="!w-full !border !rounded-md !p-2 !text-sm"
             />

              

          </div>
       <FormControl className='!mt-5'>
      <FormLabel id="demo-row-radio-buttons-group-label">Address Type</FormLabel>
      <RadioGroup
        row
        aria-labelledby="demo-row-radio-buttons-group-label"
        name="row-radio-buttons-group"
        value={newAddress?.addressType}
        onChange={handleChangeAddressType}
      >
        <FormControlLabel  value="home" control={<Radio />} label="Home" />
        {/* <FormControlLabel value="work" control={<Radio />} label="Work" /> */}
        <FormControlLabel value="office" control={<Radio />} label="Office" />
         
      </RadioGroup>
     </FormControl>
          <div className="flex !space-x-2 !mt-4">
            {editingAddressId ? (
              <>
                <Button
                  onClick={handleUpdateAddress}
                  disabled={isLoading}
                  className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg shadow-md hover:!bg-green-700 transition-colors duration-200"
                >
                  {isLoading ? <CircularProgress size={20} color="inherit" /> : 'Save Changes'}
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
                disabled={isLoading}
                className="!px-4 !py-2 !bg-green-600 !text-white rounded-lg shadow-md hover:!bg-green-700 transition-colors duration-200"
              >
                {isLoading ? <CircularProgress size={20} color="inherit" /> : 'Save Address'}
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Address List */}
      {addresses?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <div key={address._id} className="bg-gray-50 !p-4 rounded-lg border border-gray-200 shadow-sm cursor-pointer">
              <span className="text-white font-medium bg-[#a0a0a0d8] rounded-sm !p-1 ">{address.addressType}</span>
              <div className="flex justify-between items-start !mb-2 !mt-2">

                <h4 className="text-lg font-semibold text-gray-800">{address.address_line}</h4>
                <div className="!flex !space-x-2">
                  <button onClick={() => handleEditClick(address)} className="!text-blue-500 hover:!text-blue-700 transition-colors duration-200" title="Edit Address">
                    ✏️
                  </button>
                  <button onClick={() => handleDeleteAddress(address._id)} className="!text-red-500 hover:!text-red-700 transition-colors duration-200" title="Delete Address">
                    🗑️
                  </button>
                </div>
              </div>
              <p className="text-gray-600">{address.landMark}</p>
              <p className="text-gray-600">{address.mobile}</p>
              <p className="text-gray-600">{address.city}, {address.state} {address.pincode}</p>
              <p className="text-gray-600">{address.country}</p>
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




