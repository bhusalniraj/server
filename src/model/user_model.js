import mongoose from "mongoose";
import bcrypt from 'bcryptjs'

 export const userSchema = new mongoose.Schema({
    profileImg:{type:Object},
    firstName:{type:String,required:true},
    lastName:{type:String,required:true},
    gender:{type:String,required:true,enum:["male","female","other"]},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    address:[{
        state:{type:String,required:true},
        city:{type:String,required:true},
        pincode:{type:Number,required:true},
        street:{type:String,required:true},
        landmark:{type:String,required:true},
        phone:{type:Number,required:true,unique:true},

    }],
    isAddress:{type:Boolean,default:false},
    role:{type:String,enum:['user','admin'],required:true},
    orderid:[{type:mongoose.Schema.Types.ObjectId,ref:'order'}],
    cartiid:[{type:mongoose.Schema.Types.ObjectId,ref:'cart'}],
    verification:{
        user:{
            isDeleted:{type:Boolean,default:false},
            isVerified:{type:Boolean,default:false},
            isBlocked:{type:Boolean,default:false},
            reason:{type:String,default:null},
            otp:{type:Number,default:null},
            otpATM:{type:Boolean,default:true},
            otpExpiry:{type:Date,default:null},
            localTime:{type:Boolean,default:null},
        },
        admin:{
            otp:{type:Number,default:null},
            otpATM:{type:Number,default:3},
             otpExpiry:{type:Date,default:null},

        }
    },
    login_info:[{login_time:Date,deviceName:String,location:Object}] 

},
 {timestamps:true}

)
 export const user_model=mongoose.model("user",userSchema);
  