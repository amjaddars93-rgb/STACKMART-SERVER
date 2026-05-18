const express = require("express");
const {  postProductControllers, productupdatedControllers,  productdeleteControllers, getproductControllers, getproductByidControllers } = require("../controllers/productsController");
const router = express.Router();

router.get("/products-get", getproductControllers);
router.get("/products-get/:id", getproductByidControllers);
router.post("/product-add", postProductControllers);
router.put("/product-update/:id", productupdatedControllers);
router.delete("/product-delete/:id", productdeleteControllers);

module.exports = router;
