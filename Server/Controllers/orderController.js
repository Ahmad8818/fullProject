import orderModel from "../Models/orderModel.js";
import productModel from "../Models/productModel.js"





export const createOrder = async (req, res)=>{
    try {
        const {userId, products, paymentId, payment_status, delivery_address, totalAmt, date} = req.body
      let order = new orderModel({
        userId:userId,
        products:products,
        paymentId:paymentId,
        payment_status:payment_status,
        delivery_address:delivery_address,
        totalAmt:totalAmt,
        date:date,

      })  

      if(!order){
        res.status(500).json({
            error:true,
            success:false
        })
      }
    for (let i = 0; i < req.body.products.length; i++){
        await productModel.findByIdAndUpdate(
            req.body.products[i].productId,
            {
                countInStock: parseInt(req.body.products[i].countInStock - req.body.products[i].quantity),
            },
            {new:true}

        )
    }  
    order =  await order.save();

       return res.status(200).json({
        error:false,
        success:true,
        message:"order Placed",
        order:order
       })



    } catch (error) {
      return res.status(500).json({
        message:error.message || error,
        error:true,
        success:false,
      })  
    }
}
export const getOrderDetail = async (req,res) => {
    try {
        const userId = req.userId;
        const orderList = await orderModel.find({  userId:userId }).sort({ createdAt: -1 }).populate('delivery_address  userId')    
        return res.status(200).json({
        message:"order list  ",
        error:false,
        success:true,
        data:orderList
    }) 
    } catch (error) {
       console.error('togetCart not find:', error);
return res.status(500).json({
message: error.message || 'An unexpected error occurred during gettoCartitemController   .',
error: true,
success: false,
});  
    }
}
