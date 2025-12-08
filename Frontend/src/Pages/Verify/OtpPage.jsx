import React, { useState, useRef, useEffect, useContext } from 'react';
import OtpInput from "./OtpInp"
import { useNavigate } from 'react-router-dom';
import { postData } from '../../utils/api';
import { myContext } from '../../App';


// OtpPage Component
const OtpPage = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const context = useContext(myContext)
  const actionType = localStorage.getItem("actionType")
  const action = localStorage.getItem("verifyEmail")
   
  const handleOtpChange = (newOtp) => {
    setOtp(newOtp);
    if (message) setMessage('otp change'); // Clear message when OTP changes
  };


  //todo:test
  useEffect(() => {
  setEmail(localStorage.getItem("userEmail") || "");
}, []);

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const actionType = localStorage.getItem("actionType");

    // Validation
    if (otp.length !== 6) {
      setMessage("Please enter a complete 6-digit OTP.");
      return;
    }

    if (actionType !== "forgotPassword") {
      // Verify email OTP
      const res = await postData("/api/user/verifyEmail", {
        email: localStorage.getItem("userEmail"),
        otp: otp,
      });

      if (res?.error === false) {
        context.alertBox("success", res?.message);
        localStorage.removeItem("userEmail");
        navigate("/login");
      } else {
        context.alertBox("error", res?.message || "OTP verification failed");
      }

    } else {
      // Verify forgot password OTP
      const res = await postData("/api/user/verifyForgotPasswordOtp", {
        email: localStorage.getItem("userEmail"),
        otp: otp,
      });

      if (res?.error === false) {
        context.alertBox("success", res?.message);
        navigate("/forgotPass");
      } else {
        context.alertBox("error", res?.message || "OTP verification failed");
      }
    }

  } catch (error) {
    console.error("OTP Verification Error:", error);
    context.alertBox("error", "Something went wrong while verifying OTP");
  } finally {
    setIsLoading(false);
  }
};

// useEffect(() => {
//   setEmail(localStorage.getItem("userEmail") || "");
// }, []);
//   const handleSubmit = (e) => {
//     e.preventDefault();
// //     if (action  !== "verifyemail" )
// //     {
// //     postData("/api/user/verifyEmail",{
// //         email:localStorage.getItem("userEmail1"),
// //         otp:otp
// //       }).then((res)=>{
// //          if(res?.error === false){
// //           context.alertBox("success",res?.message)
// //            localStorage.removeItem("userEmail1") // to remove the email from localStorage but i remove in login page 
// //           navigate("/")
// //          }else{
// //           context.alertBox("error",res?.message)

// //          }
// //       })
// // }
//   const actionType = localStorage.getItem("actionType")
//   if(actionType !== 'forgotPassword'){

// setIsLoading(true); // Show loading state

//  if (otp.length === 6) {
//       // Simulate API call for OTP verification
//       postData("/api/user/verifyEmail",{
//         email:localStorage.getItem("userEmail"),
//         otp:otp
//       }).then((res)=>{
//          if(res?.error === false){
//           context.alertBox("success",res?.message)
//            localStorage.removeItem("userEmail") // to remove the email from localStorage but i remove in login page 
//           navigate("/login")
//          }else{
//           context.alertBox("error",res?.message)

//          }
//       })
//       setTimeout(() => {
//         if (otp === otp) { // Replace with your actual verification logic
//           // context.alertBox("success","OTP Verified Successfully!")
//             // navigate("/forgotPass")
//           // In a real app, you would navigate or proceed here
//         } else {
//           setMessage('Invalid OTP. Please try again.');
//         }
//         setIsLoading(false); // Hide loading state
//       }, 1500); // Simulate network delay
//     } else {
//       setMessage('Please enter a complete 6-digit OTP.');
//       setIsLoading(false); // Hide loading state
//     }

//   }else{
//     postData("/api/user/verifyForgotPasswordOtp",{
//         email:localStorage.getItem("userEmail"),
//         otp:otp
//       }).then((res)=>{
//          if(res?.error === false){
//           context.alertBox("success",res?.message)
//           navigate("/forgotPass")
//          }else{
//           context.alertBox("error",res?.message)

//          }
//         })
//   }
    
   
//   };

  const handleResendCode = () => {
    setIsLoading(true);
    setMessage('Resending code...');
    // Simulate API call to resend OTP
    setTimeout(() => {
      setMessage('New OTP sent! Please check your device.');
      setOtp(''); // Clear OTP input for new code
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 !p-4 font-inter" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="bg-white !p-8 md:!p-10 rounded-xl shadow-lg text-center w-full max-w-sm md:max-w-md">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 !mb-4">Enter Verification Code</h2>
        <p className="text-gray-600 !mb-8 text-base md:text-lg">A 6-digit code has been sent to your <span className='text-[#ff5252] font-bold  '>{email}</span>   .</p>

        <form onSubmit={handleSubmit}>
          <OtpInput length={6} otp={otp} onChange={handleOtpChange} />

          {message && (
            <p className={`!mt-5 text-base md:text-lg font-semibold ${message.includes('Invalid') || message.includes('Resending code') ? 'text-red-600' : 'text-green-600'}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className={`w-full !py-3 !px-6 !mt-8 rounded-lg text-lg font-semibold transition-all duration-300 ease-in-out
              ${otp.length === 6 && !isLoading ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg' : 'bg-blue-400 text-gray-200 cursor-not-allowed'}
            `}
            disabled={otp.length !== 6 || isLoading}
          >
            {isLoading && otp.length === 6 ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
           {/* <p className='!mt-8  flex gap-2 items-start text-[#000000b0] text-[15px] '>OTP send to <span className='text-[#ff5252] font-bold  '>" {email} "</span></p> */}

        <div className="!mt-0 !pt-6 border-t border-gray-200">

          <p className="text-gray-500 !mb-3 text-sm md:text-base">Didn't receive the code?</p>
          <button
            onClick={handleResendCode}
            className={`text-blue-600 hover:text-blue-700 font-medium text-base md:text-lg transition-colors duration-200 ease-in-out
              ${isLoading ? 'cursor-not-allowed opacity-70' : ''}
            `}
            disabled={isLoading}
          >
            {isLoading && message.includes('Resending code') ? 'Sending...' : 'Resend Code'}
          </button>
        </div>
      </div>
    </div>
  );
};
export default OtpPage;