import mongoose, { Schema } from "mongoose";

const addressSchema = new  mongoose.Schema({
    address_line:{
         type:String,
         default:""
    },
    city:{
         type:String,
         default:"" 
    },
    state:{
         type:String,
         default:""
    },
    pincode:{
         type:String,
    },
    country:{
         type:String,
    },
   mobile:{
         type:Number,
         default:null

    },
    status:{
         type:Boolean,
         default:false

    },
    addressType:{
     type:String,
     enum:['home','office','work'],
    },
  userId:{
     type: String,
    default:""
    },
    selected:{
     type:Boolean,
     default:true,
    },
    landMark:{
     type:String
    },
  


},
{timestamps:true}
)

const addressModel= mongoose.model("address",addressSchema)
export default addressModel;
