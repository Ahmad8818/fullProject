import mongoose, { Schema } from "mongoose";

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true ,"Provide name "]
    },
    email:{
         type:String,
        required:[true ,"Provide email "],
        unique:true   
    },
    password:{
        type:String,
        required:[true ,"Provide password "]
    },
    avatar:{
         type:String,
         default:""
    },
    mobile:{
         type:Number,
         default:null,
         index: true
    },
    
    verify_email:{
         type:Boolean,
         default:false

    },
     access_token:{
         type:String,
         default:""

    },
    refresh_token:{
         type:String,
         default:""

    },
    last_login_date:{
    type:Date,
    default:""
    },
    status:{
    type:String,
    enum:["Active","inAvtive" ,"suspended"],
    default:"Active"
    },
    adress_details:[
        {
            type:mongoose.Schema.ObjectId,
            ref:"address"
        }
    ],
    // shopping_cart:[
    //     {
    //         type:mongoose.Schema.ObjectId,
    //         ref:"cartProduct"
    //     }
    // ],
     order_history:[
        {
            type:mongoose.Schema.ObjectId,
            ref:"order"
        }
    ],
    
    otp:{
        type:String,
    },
    otpExpires:{
        type:Date,
        
    },
    role:{
        type: String,
        enum:["Admin" , "User"],
        default:"User",
        index: true
    },
    signUpWithGoogle:{
       type:Boolean,
       default:false
    }


},
{timestamps:true}
)

const userModel= mongoose.model("User",userSchema)
export default userModel;
