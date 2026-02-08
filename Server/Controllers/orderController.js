// import Stripe from "stripe";
// import orderModel from "../Models/orderModel.js";
// import productModel from "../Models/productModel.js"
// import userModel from "../Models/userModel.js";
// import dotenv from "dotenv";
// dotenv.config();
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// export const createOrder = async (req, res) => {
//     try {
//         const { userId, products, paymentId, payment_status, delivery_address, totalAmt, date } = req.body;

//         // 1. Create the Order object
//         let order = new orderModel({
//             userId,
//             products,
//             paymentId,
//             payment_status,
//             delivery_address,
//             totalAmt,
//             date,
//         });

//         // 2. Save the order first to get the generated _id
//         order = await order.save();

//         if (!order) {
//             return res.status(500).json({
//                 error: true,
//                 success: false,
//                 message: "Failed to create order"
//             });
//         }

//         // 3. UPDATE USER ORDER HISTORY (The missing part)
//         await userModel.findByIdAndUpdate(
//             userId, 
//             { $push: { order_history: order._id } }, 
//             { new: true }
//         );

//         // 4. Update Product Stocks
//         for (let i = 0; i < products.length; i++) {
//             const product = await productModel.findById(products[i].productId);
//             if (product) {
//                 await productModel.findByIdAndUpdate(
//                     products[i].productId,
//                     {
//                         countInStock: parseInt(product.countInStock - products[i].quantity),
//                     },
//                     { new: true }
//                 );
//             }
//         }

//         return res.status(200).json({
//             error: false,
//             success: true,
//             message: "Order Placed Successfully",
//             order: order
//         });

//     } catch (error) {
//         return res.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false,
//         });
//     }
// }

// // export const createOrder = async (req, res)=>{
// //     try {
// //         const {userId, products, paymentId, payment_status, delivery_address, totalAmt, date} = req.body
// //       let order = new orderModel({
// //         userId:userId,
// //         products:products,
// //         paymentId:paymentId,
// //         payment_status:payment_status,
// //         delivery_address:delivery_address,
// //         totalAmt:totalAmt,
// //         date:date,

// //       })  

// //       if(!order){
// //         res.status(500).json({
// //             error:true,
// //             success:false
// //         })
// //       }
// //     for (let i = 0; i < req.body.products.length; i++){
// //         await productModel.findByIdAndUpdate(
// //             req.body.products[i].productId,
// //             {
// //                 countInStock: parseInt(req.body.products[i].countInStock - req.body.products[i].quantity),
// //             },
// //             {new:true}

// //         )
// //     }  
// //     order =  await order.save();

// //        return res.status(200).json({
// //         error:false,
// //         success:true,
// //         message:"order Placed",
// //         order:order
// //        })



// //     } catch (error) {
// //       return res.status(500).json({
// //         message:error.message || error,
// //         error:true,
// //         success:false,
// //       })  
// //     }
// // }
// // export const getOrderDetail = async (req,res) => {
// //     try {
      
// //         const userId = req.userId;
// //         const orderList = await orderModel.find({  userId:userId }).sort({ createdAt: -1 }).populate('delivery_address  userId')    
// //         return res.status(200).json({
// //         message:"order list  ",
// //         error:false,
// //         success:true,
// //         data:orderList
// //     }) 
// //     } catch (error) {
// //        console.error('togetCart not find:', error);
// // return res.status(500).json({
// // message: error.message || 'An unexpected error occurred during gettoCartitemController   .',
// // error: true,
// // success: false,
// // });  
// //     }
// // }
// export const getOrderDetail = async (req, res) => {
//   try {
//     const userId = req.userId;
//      const page = parseInt(req.query.page) || 1;
//     const perPage = parseInt(req.query.perPage) ;
//     const totalPosts = await productModel.countDocuments() ;
//     const totalPages = Math.ceil(totalPosts / perPage ) ;
// if(page> totalPages){
//   return res.status(400).json({
//     message:"page not foud ",
//     success:false
//   })
// }
// const orders = await orderModel
//      .find({ userId: userId })
//      .populate('delivery_address  userId') 
//      .skip((page - 1)*perPage)
//      .limit(perPage)
//      .exec();
// if (!orders){
//   return res.status(400).json({
//     message:"order not found ",
//     success:false,
//   })
// }
     

//      return res.status(200).json({
//     message:"orders successfully find  ",
//     success:true,
//     error:false,
//     data: orders,
//     page:page,
//     totalPages:totalPages
//   })

//   } catch (error) {
//     console.error("getOrderDetail error:", error);
//     return res.status(500).json({
//       message: error.message || "Server error",
//       error: true,
//       success: false
//     });
//   }
// };

// export const updateOrderDetail = async (req,res) => {
//     try {
//       const {order_status, id} = req.body  ;
//       const orderUpdate = await orderModel.updateOne(
//         {
//           _id:id,
//       },{
//               order_status:order_status
//       },{
//         new:true,
//       }
//     )

//         return res.status(200).json({
//         message:"order update  ",
//         error:false,
//         success:true,
//         data:orderUpdate
//     }) 
//     } catch (error) {
//        console.error('togetCart not find:', error);
// return res.status(500).json({
// message: error.message || 'An unexpected error occurred during gettoOrderUpdated   .',
// error: true,
// success: false,
// });  
//     }
// }
// export const totalSaleController = async (req,res) => {
//     try {
//       const currentYear = new Date().getFullYear();
//       const orderList = await orderModel.find();
//       let totalSale = 0;
//       let monthlySale = [
//         {
//          name:'JAN',
//          totalSale: 0
//         },
//         {
//          name:'FEB',
//          totalSale: 0
//         },
//         {
//          name:'MAR',
//          totalSale: 0
//         },
//         {
//          name:'APR',
//          totalSale: 0
//         },
//         {
//          name:'MAY',
//          totalSale: 0
//         },
//         {
//          name:'JUN',
//          totalSale: 0
//         },
//         {
//          name:'JUL',
//          totalSale: 0
//         },
//         {
//          name:'AUG',
//          totalSale: 0
//         },
//         {
//          name:'SEP',
//          totalSale: 0
//         },
//         {
//          name:'OCT',
//          totalSale: 0
//         },
//         {
//          name:'NOV',
//          totalSale: 0
//         },
//         {
//          name:'DEC',
//          totalSale: 0
//         },
//       ]

//       for(let i = 0 ; i < orderList.length; i++){
//         totalSale = totalSale + parseInt(orderList[i].totalAmt);
//         const str = JSON.stringify(orderList[i]?.createdAt);
//         const year  = str.substr(1, 4);
//         const monthStr  = str.substr(6, 8);
//         const month = parseInt(monthStr.substr(0,2));

//         if(currentYear == year){
//          if(month === 1){
//           monthlySale[0] = {
//             name:'JAN',
//             totalSale:monthlySale[0].totalSale = parseInt(monthlySale[0].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 2){
//           monthlySale[0] = {
//             name:'FEB',
//             totalSale:monthlySale[1].totalSale = parseInt(monthlySale[1].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 2){
//           monthlySale[0] = {
//             name:'MAR',
//             totalSale:monthlySale[2].totalSale = parseInt(monthlySale[2].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 4){
//           monthlySale[0] = {
//             name:'APR',
//             totalSale:monthlySale[3].totalSale = parseInt(monthlySale[3].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 5){
//           monthlySale[0] = {
//             name:'MAY',
//             totalSale:monthlySale[4].totalSale = parseInt(monthlySale[4].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 6){
//           monthlySale[0] = {
//             name:'JUN',
//             totalSale:monthlySale[5].totalSale = parseInt(monthlySale[5].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 7){
//           monthlySale[0] = {
//             name:'JUL',
//             totalSale:monthlySale[6].totalSale = parseInt(monthlySale[6].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 8){
//           monthlySale[0] = {
//             name:'AUG',
//             totalSale:monthlySale[7].totalSale = parseInt(monthlySale[7].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 9){
//           monthlySale[0] = {
//             name:'SEP',
//             totalSale:monthlySale[8].totalSale = parseInt(monthlySale[8].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 10){
//           monthlySale[0] = {
//             name:'OCT',
//             totalSale:monthlySale[9].totalSale = parseInt(monthlySale[9].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 11){
//           monthlySale[0] = {
//             name:'NOV',
//             totalSale:monthlySale[10].totalSale = parseInt(monthlySale[10].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//           if(month === 12){
//           monthlySale[0] = {
//             name:'DEC',
//             totalSale:monthlySale[11].totalSale = parseInt(monthlySale[11].totalSale)
//              + parseInt(orderList[i].totalAmt)
//           }
//          } 
//         }
//       }

//         return res.status(200).json({
//         totalSale:totalSale,
//         monthlySale:monthlySale,
//         error:false,
//         success:true,
//     }) 
//     } catch (error) {
//        console.error('totalSaleController not find:', error);
// return res.status(500).json({
// message: error.message || 'An unexpected error occurred during totalSaleController   .',
// error: true,
// success: false,
// });  
//     }
// }
// export const totalUserController = async (req, res)=>{
//   try {
//     const user = await userModel.aggregate([
//       {
//         $group:{
//           _id:{year:{$year:'$createdAt'}, month:{$month: '$createdAt'}},
//           count:{$sum:1},
//         },
//       },
//       {
//         $sort:{'_id.year': 1, '_id.month':1}
//       }
//     ]);

//      let monthlyUser = [
//         {
//          name:'JAN',
//          totalUser: 0
//         },
//         {
//          name:'FEB',
//         totalUser: 0

//         },
//         {
//          name:'MAR',
//         totalUser: 0
//         },
//         {
//          name:'APR',
//          totalUser: 0
//         },
//         {
//          name:'MAY',
//          totalUser: 0
//         },
//         {
//          name:'JUN',
//          totalUser: 0
//         },
//         {
//          name:'JUL',
//          totalUser: 0
//         },
//         {
//          name:'AUG',
//          totalUser: 0
//         },
//         {
//          name:'SEP',
//          totalUser: 0
//         },
//         {
//          name:'OCT',
//          totalUser: 0
//         },
//         {
//          name:'NOV',
//          totalUser: 0
//         },
//         {
//          name:'DEC',
//          totalUser: 0
//         },
//       ]

//       for(let i = 0 ; i < user.length; i++){
//           if(user[i]?._id?.month === 1){
//             monthlyUser[0] = {
//               name:'JAN',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 2){
//             monthlyUser[1] = {
//               name:'FEB',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 3){
//             monthlyUser[2] = {
//               name:'MAR',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 4){
//             monthlyUser[3] = {
//               name:'APR',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 5){
//             monthlyUser[4] = {
//               name:'MAY',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 6){
//             monthlyUser[5] = {
//               name:'JUN',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 7){
//             monthlyUser[6] = {
//               name:'JUL',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 8){
//             monthlyUser[7] = {
//               name:'AUG',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 9){
//             monthlyUser[8] = {
//               name:'SEP',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 10){
//             monthlyUser[9] = {
//               name:'OCT',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 11){
//             monthlyUser[10] = {
//               name:'NOV',
//               totalUser:user[i].count
//             }
//           }
//           if(user[i]?._id?.month === 12){
//             monthlyUser[11] = {
//               name:'DEC',
//               totalUser:user[i].count
//             }
//           }

        

        
//       }
//          return res.status(200).json({
//         totalUser:monthlyUser,
//         error:false,
//         success:true,
//     }) 
//   } catch (error) {
//          console.error('totalUserController not find:', error);
// return res.status(500).json({
// message: error.message || 'An unexpected error occurred during totalUserController   .',
// error: true,
// success: false,
// });  
//   }
// }

// export const stripePayment = async (req, res) => {
//   try {
//     const { products, userId, delivery_address } = req.body;

//     //   Ensure images exist
//     const imageUrl =
//       Array.isArray(products.images) && products.images.length > 0
//         ? products.images[0]
//         : "https://via.placeholder.com/200x200?text=No+Image";

//     //  Create Stripe session
//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       line_items: [
//         {
//           price_data: {
//             currency: "usd",
//             product_data: {
//               name: products.name,
//               images: [imageUrl], // Stripe needs an array of string URLs
//             },
//             unit_amount: Math.round(products.price * 100), // Stripe takes price in cents
//           },
//           quantity: 1,
//         },
//       ],
//       mode: "payment",
//       success_url: `${process.env.FRONTEND_URL}/success`,
//       cancel_url: `${process.env.FRONTEND_URL}/cancel`,
//       metadata: {
//         userId,
//         products: JSON.stringify(products),
//         delivery_address: JSON.stringify(delivery_address),
//       },
//     });

//     return res.json({ url: session.url });
//   } catch (error) {
//     console.error("  Stripe Payment Error:", error);
//     return res.status(500).json({
//       message:
//         error.message || "Unexpected error during Stripe session creation.",
//       error: true,
//       success: false,
//     });
//   }
// };

// export const stripeWebhook = async (req, res) => {
//   const sig = req.headers["stripe-signature"];
//   let event;

//   try {
//     event = stripe.webhooks.constructEvent(
//       req.rawBody,
//       sig,
//       process.env.STRIPE_WEBHOOK_SECRET
//     );
//   } catch (err) {
//     console.error("  Webhook signature verification failed:", err.message);
//     return res.status(400).send(`Webhook Error: ${err.message}`);
//   }

//   //   Handle successful payment event
//   if (event.type === "checkout.session.completed") {
//     const session = event.data.object;
//     const metadata = session.metadata;

//     try {
//       const userId = metadata.userId;
//       const products = JSON.parse(metadata.products);
//       const delivery_address = JSON.parse(metadata.delivery_address);

//       //   Create order in DB
//       let order = new orderModel({
//         userId,
//         products,
//         paymentId: session.payment_intent,
//         payment_status: "paid With Stripe",
//         order_status: "confirm",
//         delivery_address,
//         totalAmt: session.amount_total / 100,
//         invoice_recipt: "Stripe Payment",
//         date: new Date(),
//       });

//       order = await order.save();

//       for (let i = 0; i < products.length; i++) {
//         await productModel.findByIdAndUpdate(
//           products[i].productId,
//           {
//             countInStock:
//               parseInt(products[i].countInStock) - parseInt(products[i].quantity),
//           },
//           { new: true }
//         );
//       }

//       console.log(" Stripe payment successful. Order created:", order._id);
//     } catch (err) {
//       console.error(" Error saving order from webhook:", err);
//     }
//   }

//   res.json({ received: true });
// };
 
// export const adminOrderList = async (req, res) => {
//   try {
//     // Ensure this comes from your auth middleware
//     // const userRole = req.role;
//     // if (userRole !== "admin") {
//     //   return res.status(403).json({
//     //     success: false,
//     //     message: "Access denied. Admins only."
//     //   });
//     // }

//     const page = Math.max(parseInt(req.query.page) || 1, 1);
//     const perPage = Math.min(parseInt(req.query.perPage) || 10, 50);
//     const search = req.query.search?.trim();

//     // Build search query
//     let query = {};
//     if (search) {
//       const orConditions = [
//         { order_status: { $regex: search, $options: "i" } },
//         { payment_status: { $regex: search, $options: "i" } }
//       ];

//       // If valid ObjectId, allow search by order _id
//       if (mongoose.Types.ObjectId.isValid(search)) {
//         orConditions.push({ _id: search });
//       }

//       query.$or = orConditions;
//     }

//     // Count total orders for pagination
//     const totalOrders = await orderModel.countDocuments(query);
//     const totalPages = Math.ceil(totalOrders / perPage);

//     // Fetch orders
//     const orders = await orderModel
//       .find(query)
//       .populate({
//         path: "userId",
//         select: "name email" // only show safe fields
//       })
//       .populate({
//         path: "delivery_address"
//       })
//       .sort({ createdAt: -1 })
//       .skip((page - 1) * perPage)
//       .limit(perPage)
//       .exec();

//     return res.status(200).json({
//       success: true,
//       data: orders,
//       pagination: {
//         totalOrders,
//         totalPages,
//         currentPage: page,
//         perPage
//       }
//     });

//   } catch (error) {
//     console.error("Admin Order List Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch orders",
//       error: error.message
//     });
//   }
// };

import Stripe from "stripe";
import orderModel from "../Models/orderModel.js";
import productModel from "../Models/productModel.js"
import userModel from "../Models/userModel.js";
import dotenv from "dotenv";
dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createOrder = async (req, res) => {
    try {
        const { userId, products, paymentId, payment_status, delivery_address, totalAmt, date } = req.body;

        // 1. Create the Order object
        let order = new orderModel({
            userId,
            products,
            paymentId,
            payment_status,
            delivery_address,
            totalAmt,
            date,
        });

        // 2. Save the order first to get the generated _id
        order = await order.save();

        if (!order) {
            return res.status(500).json({
                error: true,
                success: false,
                message: "Failed to create order"
            });
        }

        // 3. UPDATE USER ORDER HISTORY (The missing part)
        await userModel.findByIdAndUpdate(
            userId, 
            { $push: { order_history: order._id } }, 
            { new: true }
        );

        // 4. Update Product Stocks
        for (let i = 0; i < products.length; i++) {
            const product = await productModel.findById(products[i].productId);
            if (product) {
                await productModel.findByIdAndUpdate(
                    products[i].productId,
                    {
                        countInStock: parseInt(product.countInStock - products[i].quantity),
                    },
                    { new: true }
                );
            }
        }

        return res.status(200).json({
            error: false,
            success: true,
            message: "Order Placed Successfully",
            order: order
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

// export const createOrder = async (req, res)=>{
//     try {
//         const {userId, products, paymentId, payment_status, delivery_address, totalAmt, date} = req.body
//       let order = new orderModel({
//         userId:userId,
//         products:products,
//         paymentId:paymentId,
//         payment_status:payment_status,
//         delivery_address:delivery_address,
//         totalAmt:totalAmt,
//         date:date,

//       })  

//       if(!order){
//         res.status(500).json({
//             error:true,
//             success:false
//         })
//       }
//     for (let i = 0; i < req.body.products.length; i++){
//         await productModel.findByIdAndUpdate(
//             req.body.products[i].productId,
//             {
//                 countInStock: parseInt(req.body.products[i].countInStock - req.body.products[i].quantity),
//             },
//             {new:true}

//         )
//     }  
//     order =  await order.save();

//        return res.status(200).json({
//         error:false,
//         success:true,
//         message:"order Placed",
//         order:order
//        })



//     } catch (error) {
//       return res.status(500).json({
//         message:error.message || error,
//         error:true,
//         success:false,
//       })  
//     }
// }
 
export const getOrderDetail = async (req, res) => {
  try {
    const userId = req.userId;
     const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}
const orders = await orderModel
     .find({})
     .populate('delivery_address  userId') 
     .sort({ createdAt: -1 })
     .skip((page - 1)*perPage)
     .limit(perPage)
     .lean()
     .exec();
if (!orders){
  return res.status(400).json({
    message:"order not found ",
    success:false,
  })
}
     

     return res.status(200).json({
    message:"orders successfully find  ",
    success:true,
    error:false,
    data: orders,
    page:page,
    totalPages:totalPages
  })

  } catch (error) {
    console.error("getOrderDetail error:", error);
    return res.status(500).json({
      message: error.message || "Server error",
      error: true,
      success: false
    });
  }
};
 
export const updateOrderDetail = async (req,res) => {
    try {
      const {order_status, id} = req.body  ;
      const orderUpdate = await orderModel.updateOne(
        {
          _id:id,
      },{
              order_status:order_status
      },{
        new:true,
      }
    )

        return res.status(200).json({
        message:"order update  ",
        error:false,
        success:true,
        data:orderUpdate
    }) 
    } catch (error) {
       console.error('togetCart not find:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during gettoOrderUpdated   .',
error: true,
success: false,
});  
    }
}
export const totalSaleController = async (req,res) => {
    try {
      const currentYear = new Date().getFullYear();
      const orderList = await orderModel.find();
      let totalSale = 0;
      let monthlySale = [
        {
         name:'JAN',
         totalSale: 0
        },
        {
         name:'FEB',
         totalSale: 0
        },
        {
         name:'MAR',
         totalSale: 0
        },
        {
         name:'APR',
         totalSale: 0
        },
        {
         name:'MAY',
         totalSale: 0
        },
        {
         name:'JUN',
         totalSale: 0
        },
        {
         name:'JUL',
         totalSale: 0
        },
        {
         name:'AUG',
         totalSale: 0
        },
        {
         name:'SEP',
         totalSale: 0
        },
        {
         name:'OCT',
         totalSale: 0
        },
        {
         name:'NOV',
         totalSale: 0
        },
        {
         name:'DEC',
         totalSale: 0
        },
      ]

      for(let i = 0 ; i < orderList.length; i++){
        totalSale = totalSale + parseInt(orderList[i].totalAmt);
        const str = JSON.stringify(orderList[i]?.createdAt);
        const year  = str.substr(1, 4);
        const monthStr  = str.substr(6, 8);
        const month = parseInt(monthStr.substr(0,2));

        if(currentYear == year){
         if(month === 1){
          monthlySale[0] = {
            name:'JAN',
            totalSale:monthlySale[0].totalSale = parseInt(monthlySale[0].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 2){
          monthlySale[0] = {
            name:'FEB',
            totalSale:monthlySale[1].totalSale = parseInt(monthlySale[1].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 2){
          monthlySale[0] = {
            name:'MAR',
            totalSale:monthlySale[2].totalSale = parseInt(monthlySale[2].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 4){
          monthlySale[0] = {
            name:'APR',
            totalSale:monthlySale[3].totalSale = parseInt(monthlySale[3].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 5){
          monthlySale[0] = {
            name:'MAY',
            totalSale:monthlySale[4].totalSale = parseInt(monthlySale[4].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 6){
          monthlySale[0] = {
            name:'JUN',
            totalSale:monthlySale[5].totalSale = parseInt(monthlySale[5].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 7){
          monthlySale[0] = {
            name:'JUL',
            totalSale:monthlySale[6].totalSale = parseInt(monthlySale[6].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 8){
          monthlySale[0] = {
            name:'AUG',
            totalSale:monthlySale[7].totalSale = parseInt(monthlySale[7].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 9){
          monthlySale[0] = {
            name:'SEP',
            totalSale:monthlySale[8].totalSale = parseInt(monthlySale[8].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 10){
          monthlySale[0] = {
            name:'OCT',
            totalSale:monthlySale[9].totalSale = parseInt(monthlySale[9].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 11){
          monthlySale[0] = {
            name:'NOV',
            totalSale:monthlySale[10].totalSale = parseInt(monthlySale[10].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
          if(month === 12){
          monthlySale[0] = {
            name:'DEC',
            totalSale:monthlySale[11].totalSale = parseInt(monthlySale[11].totalSale)
             + parseInt(orderList[i].totalAmt)
          }
         } 
        }
      }

        return res.status(200).json({
        totalSale:totalSale,
        monthlySale:monthlySale,
        error:false,
        success:true,
    }) 
    } catch (error) {
       console.error('totalSaleController not find:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during totalSaleController   .',
error: true,
success: false,
});  
    }
}
export const totalUserController = async (req, res)=>{
  try {
    const user = await userModel.aggregate([
      {
        $group:{
          _id:{year:{$year:'$createdAt'}, month:{$month: '$createdAt'}},
          count:{$sum:1},
        },
      },
      {
        $sort:{'_id.year': 1, '_id.month':1}
      }
    ]);

     let monthlyUser = [
        {
         name:'JAN',
         totalUser: 0
        },
        {
         name:'FEB',
        totalUser: 0

        },
        {
         name:'MAR',
        totalUser: 0
        },
        {
         name:'APR',
         totalUser: 0
        },
        {
         name:'MAY',
         totalUser: 0
        },
        {
         name:'JUN',
         totalUser: 0
        },
        {
         name:'JUL',
         totalUser: 0
        },
        {
         name:'AUG',
         totalUser: 0
        },
        {
         name:'SEP',
         totalUser: 0
        },
        {
         name:'OCT',
         totalUser: 0
        },
        {
         name:'NOV',
         totalUser: 0
        },
        {
         name:'DEC',
         totalUser: 0
        },
      ]

      for(let i = 0 ; i < user.length; i++){
          if(user[i]?._id?.month === 1){
            monthlyUser[0] = {
              name:'JAN',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 2){
            monthlyUser[1] = {
              name:'FEB',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 3){
            monthlyUser[2] = {
              name:'MAR',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 4){
            monthlyUser[3] = {
              name:'APR',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 5){
            monthlyUser[4] = {
              name:'MAY',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 6){
            monthlyUser[5] = {
              name:'JUN',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 7){
            monthlyUser[6] = {
              name:'JUL',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 8){
            monthlyUser[7] = {
              name:'AUG',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 9){
            monthlyUser[8] = {
              name:'SEP',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 10){
            monthlyUser[9] = {
              name:'OCT',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 11){
            monthlyUser[10] = {
              name:'NOV',
              totalUser:user[i].count
            }
          }
          if(user[i]?._id?.month === 12){
            monthlyUser[11] = {
              name:'DEC',
              totalUser:user[i].count
            }
          }

        

        
      }
         return res.status(200).json({
        totalUser:monthlyUser,
        error:false,
        success:true,
    }) 
  } catch (error) {
         console.error('totalUserController not find:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during totalUserController   .',
error: true,
success: false,
});  
  }
}

export const stripePayment = async (req, res) => {
  try {
    const { products, userId, delivery_address } = req.body;

    //   Ensure images exist
    const imageUrl =
      Array.isArray(products.images) && products.images.length > 0
        ? products.images[0]
        : "https://via.placeholder.com/200x200?text=No+Image";

    //  Create Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: products.name,
              images: [imageUrl], // Stripe needs an array of string URLs
            },
            unit_amount: Math.round(products.price * 100), // Stripe takes price in cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
      metadata: {
        userId,
        products: JSON.stringify(products),
        delivery_address: JSON.stringify(delivery_address),
      },
    });

    return res.json({ url: session.url });
  } catch (error) {
    console.error("  Stripe Payment Error:", error);
    return res.status(500).json({
      message:
        error.message || "Unexpected error during Stripe session creation.",
      error: true,
      success: false,
    });
  }
};

export const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("  Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  //   Handle successful payment event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const metadata = session.metadata;

    try {
      const userId = metadata.userId;
      const products = JSON.parse(metadata.products);
      const delivery_address = JSON.parse(metadata.delivery_address);

      //   Create order in DB
      let order = new orderModel({
        userId,
        products,
        paymentId: session.payment_intent,
        payment_status: "paid With Stripe",
        order_status: "confirm",
        delivery_address,
        totalAmt: session.amount_total / 100,
        invoice_recipt: "Stripe Payment",
        date: new Date(),
      });

      order = await order.save();

      for (let i = 0; i < products.length; i++) {
        await productModel.findByIdAndUpdate(
          products[i].productId,
          {
            countInStock:
              parseInt(products[i].countInStock) - parseInt(products[i].quantity),
          },
          { new: true }
        );
      }

      console.log(" Stripe payment successful. Order created:", order._id);
    } catch (err) {
      console.error(" Error saving order from webhook:", err);
    }
  }

  res.json({ received: true });
};
export const adminOrderList = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = req.query.search || "";
    const skip = (page - 1) * limit;

    const searchQuery = {
      $or: [
        { _id: search },
        { order_status: { $regex: search, $options: "i" } }
      ]
    };

    const orders = await orderModel
      .find(search ? searchQuery : {})
      .populate("userId delivery_address")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalOrders = await orderModel.countDocuments(
      search ? searchQuery : {}
    );

    res.status(200).json({
      error: false,
      success: true,
      data: orders,
      totalPages: Math.ceil(totalOrders / limit),
      currentPage: page
    });

  } catch (error) {
    console.error("Admin order list error:", error);
    res.status(500).json({
      error: true,
      success: false,
      message: error.message
    });
  }
};

 


export const getMyOrder = async (req, res) => {
  try {
    const userId = req.userId;
     const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) ;
    const totalPosts = await productModel.countDocuments() ;
    const totalPages = Math.ceil(totalPosts / perPage ) ;
if(page> totalPages){
  return res.status(400).json({
    message:"page not foud ",
    success:false
  })
}
const orders = await orderModel
     .find({userId:userId})
     .populate('delivery_address  userId') 
     .skip((page - 1)*perPage)
     .limit(perPage)
     .exec();
if (!orders){
  return res.status(400).json({
    message:"order not found ",
    success:false,
  })
}
     

     return res.status(200).json({
    message:"orders successfully find  ",
    success:true,
    error:false,
    data: orders,
    page:page,
    totalPages:totalPages
  })

  } catch (error) {
    console.error("getOrderDetail error:", error);
    return res.status(500).json({
      message: error.message || "Server error",
      error: true,
      success: false
    });
  }
};
 
