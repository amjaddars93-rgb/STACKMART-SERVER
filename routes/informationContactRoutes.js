const express=require('express')
const { informationContactController } = require('../controllers/informationContactController')
const router=express.Router()

router.post("/infor-contact",informationContactController)

module.exports=router