import mongoose, { Schema } from "mongoose";
const productSchema = new  mongoose.Schema({
    name:{
         type: String,
         required :true,
    },
    description:{
        type: String,
        required :true, 
    },
    images:[{
         type: String,
        required :true, 

    }],
    brand:{
         type: String,
         default: ""
    },
    price:{
         type: Number,
         default: 0,
         index: true
    },
    minPrice:{
         type: Number,
         default: 0

    },
    maxPrice:{
         type: Number,
         default: 0

    },
    page:{
         type: Number,
         default: 0

    },
    limit:{
         type: Number,
         default: 0

    },
    oldPrice:{
         type: Number,
         default: 0

    },
    catName:{
         type: String,
         default: ""
    },
    catId:{
         type: String,
         default: "",
         index: true
    },
    subCat:{
         type: String,
         default: ""
    },
    subCatId:{
         type: String,
         default: "",
         index: true
    },
    parentCatName:{
         type: String,
    },
    thirdSubCat:{
         type: String,
         default: ""
    },
    thirdSubCatId:{
         type: String,
         default: "",
         index: true
    },
    category:{
         type: mongoose.Schema.Types.ObjectId,
         ref: 'Category',
          // required: true
    },
    countInStock:{
        type:Number,
        required:true
    },
    rating:{
      type:Number,
      default:0,
      index: true
    },
    isFeatured:{
        type: Boolean,
        default: false,
        index: true
    },
   discount:{
        type:Number,
        required:true
    },
    proCatRam:[{
        type:String,
        default:null
    }],
    size:[{
        type:String,
        default:null
    }],
    productWeight:[{
        type:String,
        default:null
    }],
    sale:{
     type:Number,
     default:0
    },
    bannerImages:[{
     type:String,
     
    }],
    bannerTitle:[{
     type:String,
     default:null,
    
    }],
    isFeaturedBanner:{
        type: Boolean,
        default: false
    },
    numReviews: {
        type: Number,
        default: 0
    },
    dateCreated:{
        type:Date,
        default:Date.now,
    },

},
{timestamps: true}
)

const productModel= mongoose.model("product",productSchema)
export default productModel;
