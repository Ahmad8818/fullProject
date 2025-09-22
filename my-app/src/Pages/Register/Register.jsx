import React, { useState, useRef } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Button } from '@mui/material';
import "./Style.css";
import { Link, useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import toast, { Toaster } from 'react-hot-toast';
import { postData } from '../../utils/api';

const Register = ({ onLogin ,alertBox }) => {
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
const navigate = useNavigate()

  // State to manage form input values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
// const alertBox = (type, msg )=>{
//   if(type==='success'){
//     toast.success(msg)
//   }
//   if(type==="error"){
//     toast.error(msg)
//   }
// }
  // State for errors
  const [errors, setErrors] = useState({});
const [isLoading, setIsLoding] = useState(false)
  //  password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Refs for cursor position
  const passwordInputRef = useRef(null);
  const confirmPasswordInputRef = useRef(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const validValue = Object.values(formData).every(el => el)

  // Toggle password visibility
  const togglePasswordVisibility = (field) => {
    let inputRef;
    if (field === "password") {
      setShowPassword((prev) => !prev);
      inputRef = passwordInputRef;
    } else if (field === "confirmPassword") {
      setShowConfirmPassword((prev) => !prev);
      inputRef = confirmPasswordInputRef;
    }

    const currentCursorPos = inputRef.current
      ? inputRef.current.selectionStart
      : 0;

    requestAnimationFrame(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.setSelectionRange(currentCursorPos, currentCursorPos);
      }
    });
  };

  // Prevent blur on eye button click
  const preventBlur = (e) => e.preventDefault();

  // Validate form before submit
  const validateForm = () => {
    let newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

     if( formData.name.length<3 ){
            alertBox("error","please enter fullName")
            setIsLoding(false)
             return false
        }
         if(!emailRegex.test(formData.email) ){
            alertBox("error","please enter email")
                setIsLoding(false)
             return false
        }
         if( formData.password.length < 5){
            alertBox("error","please enter password")
            setIsLoding(false)
             return false
        }
        if( formData.confirmPassword!==formData.password ){
            alertBox("error","please confirmpassword not match")
            setIsLoding(false)
             return false
        }
        
        postData("/api/user/register",formData).then((res)=>{

            console.log(res)
            if(res?.error !== true){
            setIsLoding(false)
            alertBox("success", res?.message);
            localStorage.setItem("userEmail",formData.email)
            localStorage.setItem("userName",formData.name)
            setFormData({
                name:"",
                email:"",
                password:"",
            confirmPassword:""
            })
            navigate("/verify")
            }else{
                alertBox("error", res?.message);
                setIsLoding(false)
            }
            
        })

    console.log("Form submitted:", formData);

    
  };

  return (
<>  
{/* <Toaster/> */}
    <div className="font-inter bg-gray-100 flex items-center justify-center min-h-screen p-4">
      <div className="card bg-white rounded-3xl shadow-xl overflow-hidden
                      transform transition-all duration-500 ease-out
                      hover:-translate-y-2 hover:shadow-2xl
                      w-full max-w-md p-8 space-y-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
          Register
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Username */}
          <div className="relative mb-6">
            <input
              type="text"
              name="name"
              className="input-field border-2 rounded-xl py-3 px-4 w-full outline-none bg-transparent"
              placeholder="Username"
              value={formData.name}
              onChange={handleChange}
              disabled={isLoading === true ?true : false}

            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username}</p>
            )}
          </div>

          {/* Email */}
          <div className="relative mb-6">
            <input
              type="email"
              name="email"
              className="input-field border-2 rounded-xl py-3 px-4 w-full outline-none bg-transparent"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading === true ?true : false}

            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative mb-6">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              ref={passwordInputRef}
              className="input-field border-2 rounded-xl py-3 px-4 w-full pr-10 outline-none bg-transparent"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading === true ?true : false}

            />
            <button
              type="button"
              onMouseDown={preventBlur}
              onClick={() => togglePasswordVisibility("password")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative mb-6">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              ref={confirmPasswordInputRef}
              className="input-field border-2 rounded-xl py-3 px-4 w-full pr-10 outline-none bg-transparent"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={isLoading === true ?true : false}

            />
            <button
              type="button"
              onMouseDown={preventBlur}
              onClick={() => togglePasswordVisibility("confirmPassword")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-red-500 text-white rounded-xl py-3 px-6 font-semibold w-full text-lg mt-8
                       transition-all duration-300 shadow-lg shadow-red-500/30
                       hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-500/40
                       active:translate-y-0 active:shadow-md"
          >
            {
              isLoading === true ?
                <CircularProgress color="inherit" />
              :
                'Create Account'

            }
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <Link to='/login' >
          <Button
            // onClick={onLogin}
            className="!text-red-500 hover:!text-red-700 font-medium"
          >
            Log In
          </Button>
            </Link>
          
        </p>
      </div>
    </div>
</>

  );
};
export default Register;
