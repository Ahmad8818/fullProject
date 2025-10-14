import mongoose, { Schema } from "mongoose";

const cartProductSchema = new  mongoose.Schema({
    
    
    images:[{
      type: String,
      required:true,

    }],
    productTitle:{
     type:String,
     required:true,
    },
    rating:{
     type:Number,
     required:true,
    },
    price:{
     type:Number,
     required:true,
    },
    quantity:{
     type:Number,
     required:true,
    },
    subTotal:{
     type:Number,
     required:true,
    },
    productId:{
        type:String,
        required:true
    },
    userId:{
        type:String,
        required:true
    },
    countInStock:{
     type:Number,
     required:true,
    },
    dateCreated:{
        type:Date,
        default:Date.now,
    },
},
{timestamps:true}
)

const cartProductModel= mongoose.model("cartProduct",cartProductSchema)
export default cartProductModel;
