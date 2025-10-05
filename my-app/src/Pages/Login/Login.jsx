import React, { useState, useRef } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Button } from '@mui/material';
import "./Style.css";
import { getData, postData } from '../../utils/api';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const Login = ({ onSingup, onForgotPass, onVerify, onLoginSuccess , alertBox }) => {
const [formData, setFormData] = useState({ email: '', password: '' });
const [showPassword, setShowPassword] = useState(false);
const [focusedField, setFocusedField] = useState(null);
const passwordInputRef = useRef(null);
const [isLoading, setIsLoding] = useState(false);
const emailRegex=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
 const navigate = useNavigate();
 
 
  // Modal state
const [modal, setModal] = useState({ show: false, message: '' });

  // Handle input change
const handleChange = (e) => {
  const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
    const currentCursorPos = passwordInputRef.current?.selectionStart || 0;
    requestAnimationFrame(() => {
      if (passwordInputRef.current) {
        passwordInputRef.current.focus();
        passwordInputRef.current.setSelectionRange(currentCursorPos, currentCursorPos);
      }
    });
  };

  const preventBlur = (e) => e.preventDefault();

  const handleSubmit = (e) => {
    e.preventDefault();
     if(!emailRegex.test(formData.email) ){
            alertBox("error","please enter email")
                setIsLoding(false)
             return flase
             } 
         if( formData.password.length < 5){
            alertBox("error","please enter password")
            setIsLoding(false)
             return flase
        }
        postData("/api/user/login", formData, { withCredentials: true}).then((res) => {

             if(res?.error !== true){
            setIsLoding(false)
            alertBox("success", res?.message);
            
            setFormData({
                email:"",
                password:"",
            });
            localStorage.setItem("accessToken", res?.data?.accessToken);
            localStorage.setItem("refreshToken", res?.data?.refreshToken);
           onLoginSuccess(true)
            navigate("/")
            }else{
                alertBox("error", res?.message);
                setIsLoding(false)
            }
            
        })

  };

  // Google login handler
  const handleGoogleLogin = () => {
    setModal({ show: true, message: "Google Login integration goes here!" });
  };

  // Forgot password handler
  const forgotPassword = () => {
     if(formData.email === ""){
                alertBox("error", "Please enter email id first");
            return false
            }else{
                 alertBox("success", `Otp send `);
                localStorage.setItem("userEmail", formData.email)
                localStorage.setItem("actionType", "forgotPassword")
               
               
      postData("/api/user/forgotPassword",{
        
        email: formData.email
      }).then((res)=>{
         if(res?.error === false){
           alertBox("success",res?.message)
          navigate("/verify")
         }else{
           alertBox("error",res?.message)

         }
      })
      setTimeout(() => {
      
        setIsLoding(false); 
      }, 1500); 
    //} else {
      setIsLoding(false); // Hide loading state
    //}  
            }
  };

  return (
    <div className="font-inter bg-gray-100 flex items-center justify-center min-h-screen p-4">
      <div className="card bg-white rounded-3xl shadow-xl overflow-hidden
                      transform transition-all duration-500 ease-out
                      hover:-translate-y-2 hover:shadow-2xl
                      w-full max-w-md p-8 space-y-6">

        <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">Login</h2>

        {/* Login form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div className={`relative mb-6 input-wrapper ${formData.email || focusedField === 'email' ? 'input-active' : ''}`}>
            <input
              type="text"
              id="email"
              name="email"
              className={`input-field border-2 rounded-xl py-3 px-4 w-full 
                          transition-all duration-300 ease-in-out outline-none bg-transparent
                          ${focusedField === 'email' ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
            />
            <label htmlFor="email">Email or Username</label>
          </div>

          {/* Password */}
          <div className={`relative mb-6 input-wrapper ${formData.password || focusedField === 'password' ? 'input-active' : ''}`}>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              ref={passwordInputRef}
              className={`input-field border-2 rounded-xl py-3 px-4 w-full pr-10 
                          transition-all duration-300 ease-in-out outline-none bg-transparent
                          ${focusedField === 'password' ? 'border-red-500 ring-3 ring-red-200' : 'border-gray-300'}`}
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
            />
            <label htmlFor="password">Password</label>
            <button
              type="button"
              onMouseDown={preventBlur}
              onClick={togglePasswordVisibility}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <span
            className="cursor-pointer text-red-500 hover:text-red-700 font-medium transition-colors duration-200"
            onClick={forgotPassword}
          >
            Forgot Password?
          </span>

          <button
            type="submit"
            className="bg-red-500 text-white rounded-xl py-3 px-6 font-semibold w-full text-lg mt-6
                       transition-all duration-300 ease-in-out shadow-lg shadow-red-500/30
                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                       active:translate-y-0 active:shadow-md"
          >
            Login
          </button>
        </form>

        {/* OR Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-4 text-gray-500 text-sm">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Google Login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="bg-white text-gray-700 border border-gray-300 rounded-xl py-3 px-6 font-semibold w-full text-lg
                     flex items-center justify-center gap-3
                     transition-all duration-300 ease-in-out shadow-md
                     hover:bg-gray-50 hover:shadow-lg hover:-translate-y-0.5
                     active:translate-y-0 active:shadow-sm"
        >
          <i className="fab fa-google text-red-500 text-xl"></i>
          Sign in with Google
        </button>

        {/* Footer */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Don’t have an account?
          <Button
            className="text-red-500 hover:text-red-700 font-medium transition-colors duration-200"
            onClick={onSingup}
          >
            Sign Up
          </Button>
        </p>
      </div>

      {/* Modal */}
      {modal.show && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center">
            <p className="text-lg font-semibold mb-4">{modal.message}</p>
            <button
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg"
              onClick={() => setModal({ show: false, message: '' })}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
