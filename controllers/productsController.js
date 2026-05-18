const Product = require("../schema/productsSchema");

// GET ALL PRODUCTS
const getproductControllers = async (req, res) => {
  try {
    const products = await Product.find();
    return res.status(200).json({ success: true, data: products });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getproductByidControllers = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ If ID exists → get single product
    if (id) {
      const product = await Product.findById(id);

      if (!product) {
        return res
          .status(404)
          .json({ success: false, message: "Product not found" });
      }

      return res.status(200).json({
        success: true,
        data: product,
      });
    }

    // ✅ If no ID → get all products
    const products = await Product.find();
    return res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ADD PRODUCT
const postProductControllers = async (req, res) => {
  try {
    const { name, price, image } = req.body;

    if (!name || !price || !image) {
      return res.status(400).json({ message: "All fields required" });
    }

    const product = await Product.create({ name, price, image });

    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE PRODUCT
const productupdatedControllers = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Product.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE PRODUCT
const productdeleteControllers = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getproductControllers,
  postProductControllers,
  productupdatedControllers,
  productdeleteControllers,
  getproductByidControllers
};
