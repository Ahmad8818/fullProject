import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { editData, postData, uploadImages } from '../utils/api';
import { FaCloudUploadAlt } from "react-icons/fa";
import CircularProgress from '@mui/material/CircularProgress';
import { Button } from '@mui/material';
import {Collapse} from 'react-collapse';
import { MdOutlineLockReset } from "react-icons/md";

const UserProfile = ({userData , alertBox , isAuthenticated}) => {
const emailRegex=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
// const [phone, setPhone] = useState(''); // Assuming phone is empty initially
const [showCountryDropdown, setShowCountryDropdown] = useState(false);
const [selectedCountry, setSelectedCountry] = useState({ flag: '🇮🇳', code: '+91' }); // Default to India
const [preview,setPreview] =  useState([])
const [uploading, setuploading] = useState(false)
const navigate = useNavigate()
const selectedImages = [];
const formData1 = new FormData();
const name =  userData?.name
const email =  userData?.email
// change profile form 
  const [userId, setUserId] = useState('');
  const [isLoading, setIsLoding] = useState(false);
  const [isLoading2, setIsLoding2] = useState(false);
  const [PasswordFormShow, setPasswordFormShow] =  useState(false)

const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        
    });

const [changePassword, setChangePassword] = useState({
        email:'',
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
        
    });
const validValue = Object.values(formData).every(el => el)
const validValue2 = Object.values(changePassword).every(el => el)

useEffect(()=>{
  const token = localStorage.getItem("accessToken")
  if(token === null ){
    
    navigate("/")
  }
},[isAuthenticated])

useEffect(()=>{
  if(userData?.avatar !== "" && userData?.avatar !== undefined ){
const userAvatar = []
  userAvatar.push( userData?.avatar)
  setPreview(userAvatar)
  }
},[userData])

 useEffect(()=>{
      if( userData?._id !== "" &&  userData?._id !== undefined ){
      setUserId( userData?._id);
      setFormData({
        name:  userData?.name,
        email:  userData?.email,
        mobile:  userData?.mobile,
      })
      setChangePassword({
        email:  userData?.email,
        
      })
      }
    },[ userData])
//imageUploader
const onChangeFile = async (e, apiEndPoint) => {
  try {
    setPreview([])
   const files = e.target.files
  setuploading(true)
for(var i = 0 ; i < files.length; i++){
  if(files[i] &&  
    (
      files[i].type === 'image/jpeg' ||
      files[i].type === 'image/jpg' ||
      files[i].type === 'image/png' ||
      files[i].type === 'image/webp' 
    )){
      const file = files[i];
      selectedImages.push(file)
      formData1.append('avatar', file)
      
      uploadImages("/api/user/userAvatar", formData1).then((res)=>{
        setuploading(false)
        let avator = []
        console.log(res)
        avator.push(res?.data?.avator)
        setPreview(avator)
      })
    }else{
      alertBox("error","please select a valid jpg & png image file ")
      setuploading(false)
      return false;
    
    }
}
  } catch (error) {
    console.log(error)
  }
}

  // Example list of countries (you can expand this)
  const countries = [
    { flag: '🇺🇸', code: '+1', name: 'United States' },
    { flag: '🇨🇦', code: '+1', name: 'Canada' },
    { flag: '🇬🇧', code: '+44', name: 'United Kingdom' },
    { flag: '🇦🇺', code: '+61', name: 'Australia' },
    { flag: '🇮🇳', code: '+91', name: 'India' },
    { flag: '🇩🇪', code: '+49', name: 'Germany' },
    { flag: '🇫🇷', code: '+33', name: 'France' },
    { flag: '🇯🇵', code: '+81', name: 'Japan' },
    { flag: '🇨🇳', code: '+86', name: 'China' },
  ];
const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
         setChangePassword(prevData => ({
            ...prevData,
            [name]: value
        }));
    };
    //todo:test
const handleUpdateProfile = async (e) => {
  e.preventDefault();
  setIsLoding(true);

  try {
    // VALIDATION
    if (formData.name.length < 3) {
      alertBox("error", "please enter full name");
      return setIsLoding(false);
    }

    if (!emailRegex.test(formData.email)) {
      alertBox("error", "please enter a valid email");
      return setIsLoding(false);
    }

    if (formData.mobile.length < 12) {
      alertBox("error", "please enter mobile no");
      return setIsLoding(false);
    }

    // API CALL
    const res = await editData(`/api/user/${userId}`, formData);
    console.log(res);

    if (res?.error !== true) {
      alertBox("success", res?.data?.message);
      navigate("/");
    } else {
      alertBox("error", res?.message);
    }
  } catch (error) {
    console.error(error);
    alertBox("error", "Something went wrong");
  } finally {
    setIsLoding(false);
  }
};
const handleSubmitChangePassword = async (e) => {
  e.preventDefault();
  setIsLoding2(true);

  try {
    // VALIDATION
    if (changePassword.oldPassword.length < 6) {
      alertBox("error", "please enter correct old password");
      return setIsLoding2(false);
    }

    if (changePassword.newPassword.length < 6) {
      alertBox("error", "password must be 6 characters");
      return setIsLoding2(false);
    }

    if (changePassword.confirmPassword !== changePassword.newPassword) {
      alertBox("error", "confirm password not match");
      return setIsLoding2(false);
    }

    // API CALL
    const res = await postData(`/api/user/resetPassword`, changePassword);
    console.log(res);

    if (res?.error !== true) {
      alertBox("success", res?.message);
      navigate("/profile");
    } else {
      alertBox("error", res?.message);
    }
  } catch (error) {
    console.error(error);
    alertBox("error", "Something went wrong");
  } finally {
    setIsLoding2(false);
  }
};//todo:yaha tak

  // const handleUpdateProfile = (e) => {
  //   e.preventDefault();
  //       setIsLoding(true)
  //           if( formData.name.length < 3 ){
  //                alertBox("error","please enter fullName")
  //               setIsLoding(false)
  //                return flase
  //             }
  //            if(!emailRegex.test(formData.email) ){
  //                alertBox("error","please enter email")
  //                   setIsLoding(false)
  //                return false
  //             }
  //           if( formData.mobile.length < 12){
  //                alertBox("error","please enter mobile no ")
  //               setIsLoding(false)
  //                return flase
  //           }
            
            
  //           editData(`/api/user/${userId}`,formData).then((res)=>{
    
  //               console.log(res)
  //               if(res?.error !== true){
  //               setIsLoding(false)
  //                alertBox("success", res?.data?.message);
                
  //               navigate("/")
  //               }else{
  //                      alertBox("error", res?.message);
  //                   setIsLoding(false)
  //               }
                
  //           })
  // };
// const handleSubmitChangePassword =  (e) => {
//             e.preventDefault();
//                setIsLoding2(true)
              
//             if( changePassword.oldPassword.length < 6 ){
//                  alertBox("error","please enter oldPassword Correct")
//                 setIsLoding2(false)
//                  return false
    
    
//             }
//              if(changePassword.newPassword.length < 6 ){
//                  alertBox("error","please enter new Password atleast 6 chracter")
//                     setIsLoding2(false)
//                  return false
    
    
               
//             }
//             if( changePassword.confirmPassword !== changePassword.newPassword){
//                  alertBox("error","confirm Password not match" )
//                 setIsLoding2(false)
//                  return false
//             }
            
            
//             postData(`/api/user/resetPassword`,changePassword).then((res)=>{
    
//                 console.log(res)
//                 if(res?.error !== true){
//                 setIsLoding2(false)
//                  alertBox("success", res?.message);
//                 navigate("/profile")
//                 }else{
//                     alertBox("error", res?.message);
//                     setIsLoding2(false)
//                     return false
//                 }
                
//             })}
  

  const toggleCountryDropdown = () => {
    setShowCountryDropdown(!showCountryDropdown);
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowCountryDropdown(false); // Close dropdown after selection
  };

  return (
    <>
    <div className="flex items-center justify-center min-h-screen bg-gray-100 !p-4">
      <div className="bg-white rounded-lg shadow-xl !p-6 md:!p-8 w-full max-w-2xl">
        {/* Header */}
        <div className="flex justify-between items-center !mb-6 border-b !pb-4">
          <h2 className="text-2xl font-bold text-gray-800">User Profile</h2>
          <Button 
          className='!ml-auto  !bg-red-500 !text-white !rounded-xl !py-2 !font-semibold !mt-4
                    !transition-all !duration-300 !ease-in-out !shadow-lg !shadow-red-500/30
                    hover:!bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:!shadow-red-500/40
                    active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center '
                    onClick={()=>{setPasswordFormShow(!PasswordFormShow)}}
                    >
            Change Password
          </Button>
        </div>

        {/* Profile Image Section */}
        <div className="  flex items-center  !mb-8">
          <div className=" group   relative !w-24 !h-24 rounded-full overflow-hidden border-2 border-gray-300 flex-shrink-0">
            {
              uploading === true ?
                  <CircularProgress color="inherit" className='!m-5 ' />
              :
              <>
              {
               preview?.length !== 0 ? preview?.map((img, index ) => {
                return(
                <img 
                src={img}
                key={index}
                alt=" profile" />
                )
               }) :
                <img 
                src={"/userAvatar.jpg"}
                alt="image profile " />
              }

             
              </>

             }
              <div className="overlay  w-[100%] h-[100%] flex items-center justify-center !cursor-pointer
                 absolute  top-0 left-0 z-50 bg-[rgba(0,0,0,0.6)] opacity-0 transition-all group-hover:opacity-100 ">
                  <FaCloudUploadAlt className='absolute !text-[20px] !text-[#fff]   '/> 
                 <input 
                 type="file" 
                 accept='image/*'
                 className='absolute top-0 left-0 w-full h-full opacity-0 ' 
                 onChange={(e)=>{
                  onChangeFile(e, "/api/user/userAvatar")
                 }}
                 name="avatar"
                 />
              </div>
          </div>
         
        </div>

        {/* Profile Form */}
        <form onSubmit={handleUpdateProfile}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 !mb-8">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 !mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name='name'
                className="mt-1 block w-full !px-4 !py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={formData?.name}
                disabled={isLoading === true ?true : false}
                onChange={handleChange}
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 !mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name='email'
                className="!mt-1 block w-full !px-4 !py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 cursor-not-allowed sm:text-sm"
                value={formData.email}
                readOnly // Email is often read-only for profile updates
                onChange={handleChange}
              
              />
            </div>

            {/* Phone Number Field (with country code selector) */}
            <div className="col-span-1 md:col-span-2 relative"> {/* Added relative for dropdown positioning */}
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 !mb-1">
                Phone Number
              </label>
              <div className="relative !mt-1 flex rounded-md shadow-sm">
                <button
                  type="button" // Important to prevent form submission
                  onClick={toggleCountryDropdown}
                  className="inline-flex items-center !px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm cursor-pointer hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  aria-haspopup="true"
                  aria-expanded={showCountryDropdown ? "true" : "false"}
                >
                  {selectedCountry.flag} {selectedCountry.code}
                </button>
                <input
                  type="number"
                  id="phone"
                  name='mobile'
                  className="flex-1 block w-full rounded-none rounded-r-md !px-4 !py-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="--- ---- ----"
                  disabled={isLoading === true ?true : false}

                />
              </div>

              {/* Country Dropdown */}
              {showCountryDropdown && (
                <div className="absolute z-10 !mt-1 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 max-h-60 overflow-y-auto">
                  <ul role="menu" aria-orientation="vertical" aria-labelledby="country-code-button">
                    {countries.map((country, index) => ( // Added index here
                      <li key={country.name} className="cursor-pointer"> {/* Changed key to country.name */}
                        <button
                          type="button"
                          onClick={() => handleCountrySelect(country)}
                          className="block w-full text-left !px-4 !py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                          role="menuitem"
                        >
                          {country.flag} {country.name} ({country.code})
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Update Profile Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled = {!validValue}
               className="bg-red-500 text-white rounded-xl !py-3  font-semibold w-full text-lg !mt-8
                          transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                         hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                          active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center"
            >
            {
                isLoading === true ?
                <CircularProgress color="inherit" />
              :
                'Update Profile'

            }
            </button>
          </div>
        </form>
      </div>
    </div>

    {/* collapse the Change Password */}
<Collapse isOpened={PasswordFormShow} >
<div className="flex items-center justify-center  bg-gray-100  ">
<div className="bg-white rounded-lg shadow-xl !p-6 md:!p-8 w-full max-w-2xl ">
      <div className="flex items-center !mb-6">
        <div className="bg-blue-100 !p-3 rounded-full !mr-4">
          
          <MdOutlineLockReset className="h-8 w-8 text-[#000000b6]" />
        </div>
        <div className='flex items-center  w-full '>
          <h3 className="text-2xl font-bold text-gray-800">Change Password</h3>
          
          
        </div>
      </div>
 <form className="!space-y-6" onSubmit={handleSubmitChangePassword}>
                  
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 !mb-6">
        <div>
          <label htmlFor="oldPassword" className="block text-sm font-medium text-gray-700 !mb-1">old Password</label>
          <input
           type="text"
            id="oldPassword"
            name="oldPassword"
            className="flex-1 block w-full rounded-none rounded-r-md !px-4 !py-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={changePassword.oldPassword}
            disabled={isLoading2 === true ?true : false}
            onChange={handleChange}
          />
        </div>
       
        <div className="!md:col-span-2">
          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 !mb-1">new Password</label>
          <input
            type="text"
            id="newPassword"
            name="newPassword"
             className="flex-1 block w-full rounded-none rounded-r-md !px-4 !py-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
             value={changePassword.newPassword}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 !mb-1">Confirm Password</label>
          <div className="flex">
           
            <input
              type="text"
              id="confirmPassword"
              name="confirmPassword"
              className="flex-1 block w-full rounded-none rounded-r-md !px-4 !py-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              value={changePassword.confirmPassword}
              onChange={handleChange}
            />
          </div>
        </div>
       
      </div>
            <button type="submit"
              disabled = {!validValue2}
              className="bg-red-500 text-white rounded-xl !py-3  font-semibold w-full text-lg !mt-8
              transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
             hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
              active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center">
          {
          isLoading2 === true ?
        <CircularProgress color="inherit" />
      :
        'Update Password'

          }
                       
        </button>
      </form>
     </div>
</div>
  
</Collapse>
    </>
  );
};

export default UserProfile;
