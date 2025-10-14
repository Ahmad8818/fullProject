import mongoose, { Schema } from "mongoose";
const blogModelSchema = new  mongoose.Schema({
     images:[{
         type: String,
    }],
    title:{
     type:String,
     default:null,
    },
    description:{
     type:String,
     default:'',
    },
   
   
    dateCreated:{
        type:Date,
        default:Date.now,
    },
},
{timestamps: true}
)
const blogModel = mongoose.model("blogModel", blogModelSchema)
export default blogModel;