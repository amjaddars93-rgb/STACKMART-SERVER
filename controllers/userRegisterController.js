const User=require('../schema/userRegisterSchema')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const userRegisterController=async(req,res)=>{
    try {
        const {fullname,phone,email,password,role}=req.body;
    if(!fullname ||!phone ||!email ||!password ||!role){
        return res.status(400).json({message:"All failed are required"})
    }
    const hidpassword=await bcrypt.hash(password,10)
    console.log(hidpassword)
    const user=await User.create({
        fullname,
        phone,
        email,
        role,
        password:hidpassword

    })
    if(!user){
        return res.status(400).json({message:"User not Created"})
    }
    return res.status(201).json({message:"User created successfuly!!"})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message})
    }
}

const userLoginController= async(req,res)=>{
 try {
       const {phone ,password}=req.body
    if(!phone ||!password){
        return res.status(400).json({message:"Phone and password are required"})
    }
    const userFind=await User.findOne({phone})
    if(!userFind){
        return res.status(400).json({message:"User not Found"})
    }
    const matchpassword =await bcrypt.compare(password,userFind.password )
    if(!matchpassword){
        return res.status(400).json({message:"Invalid password"})
    }
    const token=jwt.sign(
        {id:userFind._id,phone:userFind.phone, role:userFind.role},
        "myscretkey",
        {expiresIn :"7d"}
    )
    res.cookie("token",token)
    console.log("setted cookie",res.cookie)
    return res.status(201).json({message:"user Login successfuly"
        ,user:{id:userFind._id,fullname:userFind.fullname,phone:userFind.phone, token:token


    }})
    
 } catch (error) {
    console.log(error)
 }
}



const userLogout=(req,res)=>{
try {
        res.clearCookie("token",{
         httpOnly: true,
            sameSite: "strict",
            secure: false
    })
    return res.status(200).json({message:"User Logout successfuly"})
} catch (error) {
    console.log(error)
}
}



const getUserRoleController = async (req, res) => {
  try {
    let token;

    // from header
    if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // from cookie
    if (!token && req.cookies?.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    const decoded = jwt.verify(token, "myscretkey");

    console.log("Decoded" , decoded)

    // ✅ ONLY RETURN ROLE
    return res.status(200).json({
      role: decoded.role,
    });
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};



module.exports={userRegisterController,userLoginController,userLogout ,getUserRoleController}