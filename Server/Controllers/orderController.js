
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

    // 4. Update Product Stocks in Parallel
    await Promise.all(products.map(item => 
      productModel.findByIdAndUpdate(
        item.productId,
        { $inc: { countInStock: -item.quantity } },
        { new: true }
      )
    ));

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
//      .find({})
//      .populate('delivery_address  userId') 
//      .sort({ createdAt: -1 })
//      .skip((page - 1)*perPage)
//      .limit(perPage)
//      .lean()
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

export const updateOrderDetail = async (req, res) => {
  try {
    const { order_status, id } = req.body;
    const orderUpdate = await orderModel.updateOne(
      {
        _id: id,
      }, {
      order_status: order_status
    }, {
      new: true,
    }
    )

    return res.status(200).json({
      message: "order update  ",
      error: false,
      success: true,
      data: orderUpdate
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
export const totalSaleController = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    
    const salesData = await orderModel.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${currentYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31`)
          }
        }
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          totalSale: { $sum: "$totalAmt" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    let monthlySale = monthNames.map((name, index) => ({
      name,
      totalSale: 0
    }));

    let grandTotalSale = 0;
    salesData.forEach(item => {
      const monthIndex = item._id - 1;
      if (monthlySale[monthIndex]) {
        monthlySale[monthIndex].totalSale = item.totalSale;
      }
      grandTotalSale += item.totalSale;
    });

    return res.status(200).json({
      totalSale: grandTotalSale,
      monthlySale: monthlySale,
      error: false,
      success: true,
    });

    return res.status(200).json({
      totalSale: totalSale,
      monthlySale: monthlySale,
      error: false,
      success: true,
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
export const totalUserController = async (req, res) => {
  try {
    const user = await userModel.aggregate([
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    let monthlyUser = [
      {
        name: 'JAN',
        totalUser: 0
      },
      {
        name: 'FEB',
        totalUser: 0

      },
      {
        name: 'MAR',
        totalUser: 0
      },
      {
        name: 'APR',
        totalUser: 0
      },
      {
        name: 'MAY',
        totalUser: 0
      },
      {
        name: 'JUN',
        totalUser: 0
      },
      {
        name: 'JUL',
        totalUser: 0
      },
      {
        name: 'AUG',
        totalUser: 0
      },
      {
        name: 'SEP',
        totalUser: 0
      },
      {
        name: 'OCT',
        totalUser: 0
      },
      {
        name: 'NOV',
        totalUser: 0
      },
      {
        name: 'DEC',
        totalUser: 0
      },
    ]

    for (let i = 0; i < user.length; i++) {
      if (user[i]?._id?.month === 1) {
        monthlyUser[0] = {
          name: 'JAN',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 2) {
        monthlyUser[1] = {
          name: 'FEB',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 3) {
        monthlyUser[2] = {
          name: 'MAR',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 4) {
        monthlyUser[3] = {
          name: 'APR',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 5) {
        monthlyUser[4] = {
          name: 'MAY',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 6) {
        monthlyUser[5] = {
          name: 'JUN',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 7) {
        monthlyUser[6] = {
          name: 'JUL',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 8) {
        monthlyUser[7] = {
          name: 'AUG',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 9) {
        monthlyUser[8] = {
          name: 'SEP',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 10) {
        monthlyUser[9] = {
          name: 'OCT',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 11) {
        monthlyUser[10] = {
          name: 'NOV',
          totalUser: user[i].count
        }
      }
      if (user[i]?._id?.month === 12) {
        monthlyUser[11] = {
          name: 'DEC',
          totalUser: user[i].count
        }
      }




    }
    return res.status(200).json({
      totalUser: monthlyUser,
      error: false,
      success: true,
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
      .limit(limit)
      .lean();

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
    const perPage = parseInt(req.query.perPage) || 6;

    const totalPosts = await orderModel.countDocuments({ userId });
    const totalPages = Math.ceil(totalPosts / perPage);

    const orders = await orderModel
      .find({ userId })
      .populate(['delivery_address', 'userId'])
      .sort({ createdAt: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean();

    return res.status(200).json({
      success: true,
      data: orders,
      page,
      totalPages,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getOrderDetail = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 6;

    const totalPosts = await orderModel.countDocuments();
    const totalPages = Math.ceil(totalPosts / perPage);

    const orders = await orderModel
      .find({})
      .populate(['delivery_address', 'userId'])
      .sort({ createdAt: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean();
 
    return res.status(200).json({
      success: true,
      error: false,
      data: orders,
      totalLength:totalPosts,
      page,
      totalPages,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMyUserOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const perPage = Math.max(1, parseInt(req.query.perPage) || 6);

    // Running these in parallel saves time
    const [totalPosts, orders] = await Promise.all([
      orderModel.countDocuments({ userId }),
      orderModel.find({ userId })
        .populate(['delivery_address', 'userId'])
        .sort({ createdAt: -1 })
        .skip((page - 1) * perPage)
        .limit(perPage)
        .lean() // Use .lean() for faster, read-only results
    ]);

    const totalPages = Math.ceil(totalPosts / perPage);

    return res.status(200).json({
      success: true,
      data: orders,
      page,
      totalPages,
      totalCount: totalPosts // Helpful for the UI to show "Total 15 orders"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


