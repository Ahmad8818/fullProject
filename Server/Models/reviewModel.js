import mongoose, { Schema } from "mongoose";
const reviewModelSchema = new  mongoose.Schema({
     images:[{
         type: String,
    }],
    name:{
     type:String,
     default:null,
    },
    review:{
     type:String,
     default:'',
    },
    rating:{
       type:String,
       default:"" 
    },
    userId:{
        type:String,
        default:""
    },
    productId:{
        type:String,
        default:""
    },
    dateCreated:{
        type:Date,
        default:Date.now,
    },
},
{timestamps: true}
)
const reviewModel = mongoose.model("reviewModel", reviewModelSchema)
export default reviewModel;