import mongoose, { Schema } from "mongoose";
const categorySchema = new  mongoose.Schema({
    name:{
         type: String,
         required :true,
         trim: true
    },
    images: [
    {
      url: { type: String, required: true },
      public_id: { type: String, required: true },
    },
  ],
    parentCatName:{
         type: String,
    },
    parentId:{
         type: mongoose.Schema.Types.ObjectId,
         ref: 'Category',
         default: null
    },
   
},
{timestamps: true}
)

const categoryModel= mongoose.model("Category",categorySchema)
export default categoryModel;
