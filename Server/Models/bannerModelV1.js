import mongoose, { Schema } from "mongoose";
const bannerSchemaV1 = new  mongoose.Schema({
     images:[{
         type: String,
    }],
    bannerTitle:{
     type:String,
     default:null,
    required:true,
    },
    catId:{
         type: String,
         default: ""
    },
    subCatId:{
         type: String,
         default: ""
    },
    thirdSubCatId:{
         type: String,
         default: ""
    },
    price:{
         type: Number,
         default: 0

    },
    alignInfo:[{
     type:String,
     required:true,
     default:""
     
    }],
    dateCreated:{
        type:Date,
        default:Date.now,
    },
},
{timestamps: true}
)
const bannerModelV1 = mongoose.model("homeBannerV1", bannerSchemaV1)
export default bannerModelV1;