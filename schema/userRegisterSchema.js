const mongoose=require('mongoose')

const userRegisterSchema=new mongoose.Schema({
    fullname:{type:String,required:true},
     phone: { type: String, required: true }, // ✅ FIX HERE
    email:{type:String,required:true},
    password:{type:String,required:true},
    role:{type:String,required:true}
})

module.exports=mongoose.model("User",userRegisterSchema)