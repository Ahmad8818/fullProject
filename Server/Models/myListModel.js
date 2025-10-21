import mongoose, { Schema } from "mongoose";

const myListSchema = new  mongoose.Schema({
    
    
  productId:{
     type:String,
    required:true
    },
    userId:{
    type:String,
    required:true

    },
    productTitle:{
     type:String,
     required:true

    },
     images:[{
     type:String,
     required:true

    }],
    rating:{
     type:Number,
     required:true

    },
    price:{
     type:Number,
     required:true

    },
    oldPrice:{
     type:Number,
     required:true

    },
    brand:{
     type:String,

    },
    discount:{
     type:String,
     required:true

    },
},
{timestamps:true}
)

const myListModel= mongoose.model("MyList",myListSchema)
export default myListModel;
