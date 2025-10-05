import mongoose, { Schema } from "mongoose";
const productRamSchema = new  mongoose.Schema({
     name:{
         type: String,
         required :true,
    },
    dateCreated:{
        type:Date,
        default:Date.now,
    },
},
{timestamps: true}
)
const productRamModel= mongoose.model("productRam",productRamSchema)
export default productRamModel;

