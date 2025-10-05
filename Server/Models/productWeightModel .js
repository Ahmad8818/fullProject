import mongoose, { Schema } from "mongoose";
const productWeightSchema = new  mongoose.Schema({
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
const productWeightModel= mongoose.model("productWeigth",productWeightSchema)
export default productWeightModel;

