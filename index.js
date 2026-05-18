const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
dotenv.config();


const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

const userRegisterRoutes = require('./routes/userRegisterRoutes');
const productRoutes = require('./routes/productRoutes');
const informationContactRoutes = require('./routes/informationContactRoutes');

mongoose.connect("mongodb+srv://engrsoftware2_db_user:UBkLWH3lLxC2FNTf@cluster0.pzkvzsu.mongodb.net/?appName=Cluster0")
.then(() => {
    console.log("Database is successfully connected");
})
.catch((err) => {
    console.log(err);
});

const app = express();

app.use(cookieParser());
app.use(bodyParser.json());

app.use(cors({
  origin: "http://localhost:5173", // frontend localhost
  credentials: true
}));

app.use(express.json());

app.use("/user", userRegisterRoutes);
app.use("/products", productRoutes);
app.use("/contact", informationContactRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server is running on", PORT);
});