import mongoose, { Schema } from "mongoose";
const bannerSchema = new  mongoose.Schema({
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
const bannerModel = mongoose.model("homeBanner", bannerSchema)
export default bannerModel;