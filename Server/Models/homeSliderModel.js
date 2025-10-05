import mongoose, { Schema } from "mongoose";
const homeSliderSchema = new  mongoose.Schema({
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
const homeSliderModel = mongoose.model("homeSlider", homeSliderSchema)
export default homeSliderModel;

