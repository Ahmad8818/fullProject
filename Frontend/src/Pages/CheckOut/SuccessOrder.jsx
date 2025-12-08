// import React, { useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { deleteData, postData } from "../../utils/api";


// const SuccessOrder = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     const orderData = JSON.parse(localStorage.getItem("pendingOrder"));

//     if (orderData) {
//       postData("/api/order/create", orderData)
//         .then((res) => {
//           console.log("Order created:", res);
//           localStorage.removeItem("pendingOrder");
//               if(res?.error === false){
//       deleteData(`/api/cart/emptyCart/${user?._id}`).then((res)=>{
//         context?.getCartItems();
//       })
//       navigate("/");
//     }else{
//       context?.alertBox("error",res?.message)
//     }
//         })
//         .catch((err) => console.error("Error creating order:", err));
//     }

//     setTimeout(() => navigate("/"), 4000);
//   }, []);

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen">
//       <h1 className="text-green-600 text-3xl font-bold">Payment Successful 🎉</h1>
//       <p className="text-gray-600 mt-2">Your order has been placed successfully.</p>
//     </div>
//   );
// };

// export default SuccessOrder;

// import React, { useEffect, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { deleteData, postData } from "../../utils/api";
// import { myContext } from "../../App"; // ✅ make sure this path matches your actual context import

// const SuccessOrder = () => {
//   const navigate = useNavigate();
//   const context = useContext(myContext);
//   const user = context?.userData; // ✅ get logged-in user data from context

//   useEffect(() => {
//     const orderData = JSON.parse(localStorage.getItem("pendingOrder"));

//     if (orderData && user?._id) {
//       // ✅ Add Stripe-specific details
//       const payload = {
//         ...orderData,
//         payment_status: "paid With Stripe",
//         order_status: "confirm",
//         invoice_recipt: "Stripe Payment",
//       };
// // const payload ={
// //     userId:user?._id,
// //     products: context?.cartData,
// //     paymentId:paymentId,
// //     payment_status:"COM[LETED",
// //     delivery_address: selectedAddress,
// //     totalAmt: totalamount,
// //     date: new Date().toLocaleString("en-US",{
// //       month: "short",
// //       day:"2-digit",
// //       year:"numeric"
// //     })

// //   };
//       postData("/api/order/create", payload)
//         .then((res) => {
//           console.log("✅ Order created:", res);

//           if (res?.error === false) {
//             // ✅ Clear cart from DB
//             deleteData(`/api/cart/emptyCart/${user._id}`).then(() => {
//               context?.getCartItems();
//             });

//             // ✅ Remove local order cache
//             localStorage.removeItem("pendingOrder");

//             context?.alertBox("success", "Order placed successfully!");
//             navigate("/");
//           } else {
//             context?.alertBox("error", res?.message || "Failed to create order");
//           }
//         })
//         .catch((err) => console.error("❌ Error creating order:", err));
//     } else {
//       console.warn("⚠️ No pending order found or user not logged in");
//       navigate("/");
//     }
//   }, [navigate, context, user]);

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
//       <h1 className="text-green-600 text-3xl font-bold">✅ Payment Successful</h1>
//       <p className="text-gray-600 mt-3 text-lg">
//         Your order has been placed successfully!
//       </p>
//       <p className="text-sm text-gray-400 mt-2">
//         Redirecting to home page...
//       </p>
//     </div>
//   );
// };

// export default SuccessOrder;



import React, { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { deleteData, postData } from "../../utils/api";
import { myContext } from "../../App";

const SuccessOrder = () => {
  const navigate = useNavigate();
  const context = useContext(myContext);
  const user = context?.userData;

  // useEffect(() => {
  //   const orderData = JSON.parse(localStorage.getItem("pendingOrder"));
  //   const hasOrdered = localStorage.getItem("orderAlreadyCreated");

  //   if (orderData && user?._id && !hasOrdered) {
  //     // ✅ Prevent duplicate API calls
  //     localStorage.setItem("orderAlreadyCreated", "true");

  //     const payload = {
  //       ...orderData,
  //       payment_status: "paid With Stripe",
  //       order_status: "confirm",
  //       invoice_recipt: "Stripe Payment",
  //     };

  //     postData("/api/order/create", payload)
  //       .then((res) => {
  //         console.log("✅ Order created:", res);

  //         if (res?.error === false) {
  //           deleteData(`/api/cart/emptyCart/${user._id}`).then(() => {
  //             context?.getCartItems();
  //           });

  //           localStorage.removeItem("pendingOrder");
  //           localStorage.removeItem("orderAlreadyCreated");
  //           context?.alertBox("success", "Order placed successfully!");
  //           navigate("/");
  //         } else {
  //           context?.alertBox("error", res?.message || "Failed to create order");
  //         }
  //       })
  //       .catch((err) => console.error("❌ Error creating order:", err));
  //   }
  // }, [navigate, context, user]);




useEffect(() => {  // test
  const createPendingOrder = async () => {
    try {
      const orderData = JSON.parse(localStorage.getItem("pendingOrder"));
      const hasOrdered = localStorage.getItem("orderAlreadyCreated");

      if (orderData && user?._id && !hasOrdered) {
        //   Prevent duplicate API calls
        localStorage.setItem("orderAlreadyCreated", "true");

        const payload = {
          ...orderData,
          payment_status: "paid With Stripe",
          order_status: "confirm",
          invoice_recipt: "Stripe Payment",
        };

        const res = await postData("/api/order/create", payload);
        console.log("  Order created:", res);

        if (res?.error === false) {
          await deleteData(`/api/cart/emptyCart/${user._id}`);
          context?.getCartItems();

          localStorage.removeItem("pendingOrder");
          localStorage.removeItem("orderAlreadyCreated");

          context?.alertBox("success", "Order placed successfully!");
          navigate("/");
        } else {
          context?.alertBox("error", res?.message || "Failed to create order");
        }
      }

    } catch (err) {
      console.error("  Error creating order:", err);
      context?.alertBox("error", "Something went wrong while placing the order.");
    }
  };

  createPendingOrder();
}, [navigate, context, user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-green-600 text-3xl font-bold">  Payment Successful</h1>
      <p className="text-gray-600 mt-3 text-lg">
        Your order has been placed successfully!
      </p>
      <p className="text-sm text-gray-400 mt-2">Redirecting to home page...</p>
    </div>
  );
};

export default SuccessOrder;
