import React, { useContext, useEffect, useState } from 'react';
import { myContext } from '../../App';
import { useNavigate } from 'react-router-dom';
import { editData, postData } from '../../utils/api';
import CircularProgress from '@mui/material/CircularProgress';
import { Button } from '@mui/material';
import { MdOutlineLockReset } from "react-icons/md";
import {Collapse} from 'react-collapse';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
  
const PersonalInformation = () => {

  const [userId, setUserId] = useState('');
  const [isLoading, setIsLoding] = useState(false);
  const [isLoading2, setIsLoding2] = useState(false);
  const [PasswordFormShow, setPasswordFormShow] =  useState(false)
  const context = useContext(myContext);
  const [phone, setPhone] = useState('')
  const navigate = useNavigate();
const emailRegex=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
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

    useEffect(()=>{
      if(context?.userData?._id !== "" && context?.userData?._id !== undefined ){
      setUserId(context?.userData?._id);
      setFormData({
        name: context?.userData?.name,
        email: context?.userData?.email,
        mobile: context?.userData?.mobile,
      })
      const ph = `"${context?.userData?.mobile}"`
      setPhone(ph)
      setChangePassword({
        email: context?.userData?.email,
        
      })
      }
    },[context?.userData])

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
    const validValue = Object.values(formData).every(el => el)
//Todo:test
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoding(true);

  try {
    // Validation
    if (!formData?.mobile || formData.mobile.toString().length < 12) {
      context.alertBox("error", "Please enter a valid mobile number");
      return;
    }

    if (!formData?.name || formData.name.length < 3) {
      context.alertBox("error", "Please enter full name");
      return;
    }

    // API call
    const res = await editData(`/api/user/${userId}`, formData);
    console.log(res);

    if (res?.error !== true) {
      context.alertBox("success", res?.data?.message);
      navigate("/");
    } else {
      context.alertBox("error", res?.message || "Failed to update user");
    }

  } catch (error) {
    console.error("Update User Error:", error);
    context.alertBox("error", "Something went wrong while updating user");
  } finally {
    setIsLoding(false);
  }
};


  //    const handleSubmit = async  (e) => {
  //           e.preventDefault();
  //              setIsLoding(true)
   

  // if (!formData?.mobile || formData.mobile.toString().length < 12) {
  //   context.alertBox("error", "Please enter a valid mobile number");
  //   setIsLoding(false);
  //   return false;
  // }
  //           if( formData?.name?.length < 3 ){
  //               context.alertBox("error","please enter fullName")
  //               setIsLoding(false)
  //                return flase
  //             }
            
            
  //          await editData(`/api/user/${userId}`,formData).then((res)=>{
    
  //               console.log(res)
  //               if(res?.error !== true){
  //               setIsLoding(false)
  //               context.alertBox("success", res?.data?.message);
                
  //               navigate("/")
  //               }else{
  //                   context.alertBox("error", res?.message);
  //                   setIsLoding(false)
  //               }
                
  //           })}
  const validValue2 = Object.values(changePassword).every(el => el)

  const handleSubmitChangePassword = async  (e) => {
            e.preventDefault();
               setIsLoding2(true)
              
            if( changePassword.oldPassword.length < 6 ){
                context.alertBox("error","please enter oldPassword Correct")
                setIsLoding2(false)
                 return flase
                }
             if(changePassword.newPassword.length < 6 ){
                context.alertBox("error","please enter new Password atleast 6 chracter")
                    setIsLoding2(false)
                 return false
                }
            if( changePassword.confirmPassword !== changePassword.newPassword){
                context.alertBox("error","confirm Password not match" )
                setIsLoding2(false)
                 return flase
            }
            
            
           await postData(`/api/user/resetPassword`,changePassword).then((res)=>{
    
                if(res?.error !== true){
                setIsLoding2(false)
                context.alertBox("success", res?.message);
                navigate("/profile")
                }else{
                    context.alertBox("error", res?.message);
                    setIsLoding2(false)
                    return false
                }
                
            })}

            
  return (
    <>  
    <div className="bg-white !p-6 rounded-lg">
      <div className="flex items-center !mb-6">
        <div className="bg-blue-100 !p-3 rounded-full !mr-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.006 12.006 0 001 12c0 2.755 1.122 5.239 2.934 7.079a11.983 11.983 0 0016.132 0A12.006 12.006 0 0023 12c0-2.755-1.122-5.239-2.934-7.079z" />
          </svg>
        </div>
        <div className='flex  items-center  w-full '>
          <h3 className="text-2xl font-bold text-gray-800">Personal Information</h3>
          {/* <Button 
          className='!ml-auto  !bg-red-500 !text-white !rounded-xl !py-2 !font-semibold !mt-4
                    !transition-all !duration-300 !ease-in-out !shadow-lg !shadow-red-500/30
                    hover:!bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:!shadow-red-500/40
                    active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center '
                    onClick={()=>{setPasswordFormShow(!PasswordFormShow)}}
                    >
            Change Password
          </Button> */}
          
        </div>
      </div>
 <form className="!space-y-6" onSubmit={handleSubmit}>
                  
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 !mb-6">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 !mb-1">Full name</label>
          <input
           type="text"
            id="name"
            name="name"
            className="w-full !p-3 border border-gray-300 rounded-lg focus:!ring-blue-500 focus:!border-blue-500"
            value={formData.name}
            disabled={isLoading === true ?true : false}
            onChange={handleChange}
          />
        </div>
       
        <div className="!md:col-span-2">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 !mb-1">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            disabled
            className="w-full !p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
             value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 !mb-1">Phone</label>
          <div className="flex">
              <PhoneInput
                defaultCountry="pk"
                value={phone}
                disabled = {isLoading === true ? true: false}
                onChange={(phone) => { 
                  setPhone(phone);
                setFormData({
                  mobile:phone
                })
                }
              }
                
      />
            {/* </span> */}
            {/* <input
              type="number"
              id="phone"
              name="mobile"
              className="flex-1 !p-3 border border-gray-300 rounded-r-lg focus:ring-blue-500 focus:border-blue-500"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="--- --- ----"
            /> */}
          </div>
        </div>
       
      </div>
                    <button type="submit"
                     disabled = {!validValue}
                            className="bg-red-500 text-white rounded-xl !py-3  font-semibold w-full text-lg !mt-8
                                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                                       active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center">
                          {
                            isLoading === true ?
                          <CircularProgress color="inherit" />
                        :
                        'Update Profile'

                          }
                       
                    </button>

<Button 
          className="!bg-red-500 !text-white !rounded-xl !py-3  !font-semibold w-full text-lg !mt-2
                                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                                       active:translate-y-0 active:shadow-md flex gap-3 items-center justify-center"
                    onClick={()=>{setPasswordFormShow(!PasswordFormShow)}}
                    >
            Change Password
          </Button>

                </form>
     
        
        </div>
{/* collapse the Change Password */}
<Collapse isOpened={PasswordFormShow} >

  <div className="bg-white !p-6 rounded-lg">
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
    {
            context?.userData?.signUpWithGoogle === false && 
 <div className='col'>
        
          <label htmlFor="oldPassword" className="block text-sm font-medium text-gray-700 !mb-1">old Password</label>
          <input
           type="text"
            id="oldPassword"
            name="oldPassword"
            className="w-full !p-3 border border-gray-300 rounded-lg focus:!ring-blue-500 focus:!border-blue-500"
            value={changePassword.oldPassword}
            disabled={isLoading2 === true ?true : false}
            onChange={handleChange}
          />
        </div>
      }
       
       
        <div className="!md:col-span-2 col">
          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 !mb-1">new Password</label>
          <input
            type="text"
            id="newPassword"
            name="newPassword"
            className="w-full !p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
             value={changePassword.newPassword}
            onChange={handleChange}
          />
        </div>
        <div className='col'>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 !mb-1">Confirm Password</label>
          <div className="flex">
           
            <input
              type="text"
              id="confirmPassword"
              name="confirmPassword"
              className="flex-1 !p-3 border border-gray-300 rounded-lg focus:!ring-blue-500 focus:!border-blue-500"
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
</Collapse>



</>



  );
};
export default PersonalInformation