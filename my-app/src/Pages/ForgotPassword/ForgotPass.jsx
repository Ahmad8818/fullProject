import React, { useState, useRef } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Style.css";
import { useNavigate } from 'react-router-dom';
import { postData } from '../../utils/api';

const ForgotPass = ({alertBox}) => {
const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
const navigate = useNavigate()
const [isLoading, setIsLoding] = useState(false);
const email = localStorage.getItem("userEmail")

  // State to manage form input values
  const [formData, setFormData] = useState({
    email: email,
    newPassword: '',
    confirmPassword: ''
  });

  // Error state
  const [errors, setErrors] = useState({
    email: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Modal state
  const [showModal, setShowModal] = useState(false);

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const validValue = Object.values(formData).every(el =>el)

  // Focus states
  const [focusedFields, setFocusedFields] = useState({
    email: false,
    newPassword: false,
    confirmPassword: false
  });

  // Refs for cursor retention
  const passwordInputRef = useRef(null);
  const confirmPasswordInputRef = useRef(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle focus/blur
  const handleFocus = (e) => setFocusedFields(prev => ({ ...prev, [e.target.name]: true }));
  const handleBlur = (e) => setFocusedFields(prev => ({ ...prev, [e.target.name]: false }));

  // Toggle password visibility
  const togglePasswordVisibility = (field) => {
    let inputRef = field === 'password' ? passwordInputRef : confirmPasswordInputRef;
    if (field === 'password') setShowPassword(prev => !prev);
    if (field === 'confirmPassword') setShowConfirmPassword(prev => !prev);

    const currentCursorPos = inputRef.current ? inputRef.current.selectionStart : 0;
    requestAnimationFrame(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.setSelectionRange(currentCursorPos, currentCursorPos);
      }
    });
  };

  // Prevent blur on eye icon click
  const preventBlur = (e) => e.preventDefault();
//todo:test
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoding(true);

  try {
    // Validation checks
    if (!formData.email) {
      alertBox("error", "Please enter email");
      setIsLoding(false);
      return false;
    }

    if (!formData.newPassword || formData.newPassword.length < 6) {
      alertBox("error", "Please enter password with at least 6 characters");
      setIsLoding(false);
      return false;
    }

    if (formData.confirmPassword !== formData.newPassword) {
      alertBox("error", "Confirm password does not match");
      setIsLoding(false);
      return false;
    }

    // API call
    const res = await postData(`/api/user/resetPassword`, formData);

    console.log(res);

    // Clear previous localStorage values
    localStorage.removeItem("userEmail");
    localStorage.removeItem("actionType");

    if (res?.error !== true) {
      alertBox("success", res?.message);
      localStorage.setItem("userEmail", formData.email);
      navigate("/login");
    } else {
      alertBox("error", res?.message || "Failed to reset password");
    }
  } catch (error) {
    console.error("Reset password error:", error);
    alertBox("error", "Something went wrong while resetting password");
  } finally {
    setIsLoding(false);
  }
};

  // Form submit
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //  setIsLoding(true)
  //           if( formData.email === "" ){
  //                alertBox("error","please enter email")
  //               setIsLoding(false)
  //                return flase
    
    
  //           }
  //            if(formData.newPassword <6  ){
  //              alertBox("error","please enter password at least 6 digit")
  //                   setIsLoding(false)
  //                return flase
  //           }
  //           if( formData.confirmPassword !== formData.newPassword ){
  //                alertBox("error"," confirmPassword not match")
  //               setIsLoding(false)
  //                return false
  //           }
            
  //           postData(`/api/user/resetPassword ` ,formData).then((res)=>{
    
  //               console.log(res)
  //               localStorage.removeItem("userEmail")
  //               localStorage.removeItem("actionType")
  //               if(res?.error !== true){
  //               setIsLoding(false)
  //                alertBox("success", res?.message);
  //               localStorage.setItem("userEmail",formData.email)
               
  //               navigate("/login")
  //               }else{
  //                    alertBox("error", res?.message);
  //                   setIsLoding(false)
  //               }
  //           })

  // };

  return (
    <div className="font-inter bg-gray-100 flex items-center justify-center min-h-screen p-4">
      <div className="card bg-white rounded-3xl shadow-xl overflow-hidden
                      transform transition-all duration-500 ease-out
                      hover:-translate-y-2 hover:shadow-2xl
                      w-full max-w-md p-8 space-y-6">

        <h2 className="text-4xl font-bold text-center text-gray-700 mb-8">
          Forgot Password
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div className={`relative mb-2 input-wrapper ${formData.email || focusedFields.email ? 'input-active' : ''}`}>
            <input
              type="email"
              name="email"
              className={`input-field border-2 rounded-xl py-3 px-4 w-full
                         transition-all duration-300 ease-in-out outline-none bg-transparent
                         ${focusedFields.email ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              disabled

            />
            <label>Email Address</label>
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className={`relative mb-2 input-wrapper ${formData.newPassword || focusedFields.newPassword ? 'input-active' : ''}`}>
            <input
              type={showPassword ? 'text' : 'password'}
              name="newPassword"
              ref={passwordInputRef}
              className={`input-field border-2 rounded-xl py-3 px-4 w-full pr-10
                         transition-all duration-300 ease-in-out outline-none bg-transparent
                         ${focusedFields.password ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              disabled={isLoading === true ? true : false}

            />
            <label>Password</label>
            <button
              type="button"
              onMouseDown={preventBlur}
              onClick={() => togglePasswordVisibility('password')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div className={`relative mb-2 input-wrapper ${formData.confirmPassword || focusedFields.confirmPassword ? 'input-active' : ''}`}>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              ref={confirmPasswordInputRef}
              className={`input-field border-2 rounded-xl py-3 px-4 w-full pr-10
                         transition-all duration-300 ease-in-out outline-none bg-transparent
                         ${focusedFields.confirmPassword ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
              placeholder=""
              value={formData.confirmPassword}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              disabled={isLoading === true ? true : false}

            />
            <label>Confirm Password</label>
            <button
              type="button"
              onMouseDown={preventBlur}
              onClick={() => togglePasswordVisibility('confirmPassword')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>

          <button
            type="submit"
            className="bg-red-500 text-white rounded-xl py-3 px-6 font-semibold w-full text-lg mt-8
                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                       active:translate-y-0 active:shadow-md">
            Change Password
          </button>
        </form>
      </div>

      {/* React Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center">
            <p className="text-lg font-semibold mb-4">Password reset request submitted!</p>
            <p className="text-gray-700 mb-4">Check your email for confirmation.</p>
            <button
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg"
              onClick={() => setShowModal(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForgotPass;
