const Informationcontact = require('../schema/informationContactSchema')
const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.USER_EMAIL,
        pass: process.env.USER_PASS
    }
})

const informationContactController = async (req, res) => {
    try {
        const { fullname, email, phonenumber, } = req.body;
        if (!fullname || !email || !phonenumber) {
            return res.status(400).json({ message: "All failed are required" })

        }

        const newInformationcontact = await Informationcontact.create({
            fullname,
            email,
            phonenumber
        })

        // email sending 
        const mail = transporter.sendMail({

            from:`${process.env.USER_EMAIL}`,
            to: email,
            subject:"You Contact US!!!",
            html: "<h1> I am AMjad you contacted me !!! </h1>"
        }
        )

        if(!mail){
            return res.status(400).json({ message: "NO Email Send!"})
        }
        
        if (!newInformationcontact) {
            return res.status(400).json({ message: "Contact Information Not Found" })
        }
        return res.status(201).json({ message: "User contact Information successfuly add" })
    } catch (error) {
        console.log(error)
    }
}
module.exports = { informationContactController }