import mongoose, { Schema } from "mongoose";
const logoModelSchema = new  mongoose.Schema({
     images:[{
         type: String,
    }],
       
    dateCreated:{
        type:Date,
        default:Date.now,
    },
},
{timestamps: true}
)
const logoModel = mongoose.model("logoModel", logoModelSchema)
export default logoModel;