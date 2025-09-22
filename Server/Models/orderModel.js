import mongoose, { Schema } from "mongoose";

const orderSchema = new  mongoose.Schema({
    
   userId:{
     type:mongoose.Schema.ObjectId,
     ref:"User"
    },
    orderId:{
        type:String,
        required:[true ,"Provide orderId "],
        unique:true

    },
  productId:{
     type:mongoose.Schema.ObjectId,
     ref:"product"
    },
    product_detail:{
        name:String,
        image:Array
    },
    paymentId:{
     type:Number,
     default: ""
    },
     payment_status:{
     type:Number,
     default: ""
    },
    delivery_address:{
    type:mongoose.Schema.ObjectId,
     ref:"address"
    },
    subTotalAmt:{
        type:Number,
        default:0
    },
    TotalAmt:{
        type:Number,
        default:0
    },
    invoice_recipt:{
        type:String,
        default:""
    }
   
},
{timestamps:true}
)

const orderModel= mongoose.model("order",orderSchema)
export default orderModel;
