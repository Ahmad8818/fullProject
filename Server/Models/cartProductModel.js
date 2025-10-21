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
    oldPrice:{
     type:Number,
     required:true,
    },
    discount:{
     type:Number,
    },
    size:{
        type:String,
    },
    weight:{
        type:String,
    },
    ram:{
        type:String,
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
    // userId:{
    //     type:String,
    //     required:true
    // },
    userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true,
},
    brand:{
        type:String,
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
