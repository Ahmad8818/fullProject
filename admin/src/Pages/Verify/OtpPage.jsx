import React, { useState, useRef, useEffect } from 'react';
import OtpInput from "./OtpInp"
// import { useNavigate } from 'react-router-dom';


// OtpPage Component
const OtpPage = ({onForgotPass}) => {
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  // const navigate = useNavigate();
  const handleOtpChange = (newOtp) => {
    setOtp(newOtp);
    if (message) setMessage(''); // Clear message when OTP changes
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true); // Show loading state

    if (otp.length === 6) {
      // Simulate API call for OTP verification
      setTimeout(() => {
        if (otp === '123456') { // Replace with your actual verification logic
          setMessage('OTP Verified Successfully!');
              onForgotPass();
            // navigate("/forgotPass")
          // In a real app, you would navigate or proceed here
        } else {
          setMessage('Invalid OTP. Please try again.');
        }
        setIsLoading(false); // Hide loading state
      }, 1500); // Simulate network delay
    } else {
      setMessage('Please enter a complete 6-digit OTP.');
      setIsLoading(false); // Hide loading state
    }
  };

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
        <p className="text-gray-600 !mb-8 text-base md:text-lg">A 6-digit code has been sent to your mobile number.</p>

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
           <p className='!mt-8  flex gap-2 items-start text-[#000000b0] text-[15px] '>OTP send to <span className='text-[#ff5252] font-bold  '>"  ali4455@gmail.com "</span></p>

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