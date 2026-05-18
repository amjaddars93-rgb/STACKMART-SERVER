const { default: mongoose } = require("mongoose");

const informationContactSchema=new mongoose.Schema({
    fullname:{type:String ,required:true},
    email:{type:String ,required:true},
    phonenumber:{type:String ,required:true},

})
module.exports=mongoose.model("Informationcontact",informationContactSchema)