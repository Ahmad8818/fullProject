import mongoose, { Schema } from "mongoose";

const orderSchema = new  mongoose.Schema({
    
   userId:{
     type:mongoose.Schema.ObjectId,
     ref:"User",
     index: true
    },
    products:[
        {
            productId:{
                type:String,
            },
            productTitle:{
                type:String,
            },
            quantity:{
                type:Number,
            },
            price:{
                type:Number,
            },
            images:[{
                type:String,
            }],
            subTotal:{
                type:Number
            },
        }
    ],
    paymentId:{
     type:Number,
     default: ""
    },
     payment_status:{
     type:String,
     default: ""
    },
    order_status:{
        type:String,
        default:"pending"
    },
    delivery_address:{
    type:mongoose.Schema.ObjectId,
     ref:"address"
    },
    
    totalAmt:{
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
