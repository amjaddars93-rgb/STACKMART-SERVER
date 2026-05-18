const express=require('express');
const { userRegisterController, userLoginController, userLogout, getUserRoleController } = require('../controllers/userRegisterController');
const router=express.Router();

router.post("/user-register",userRegisterController)
router.post("/user-login",userLoginController)
router.post("/user-logout",userLogout)
router.get("/user-role" ,getUserRoleController )

module.exports=router