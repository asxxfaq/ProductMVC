const product = require("../models/product")

module.exports = {
  home: async (req, res) => {
    const products = await product.find()
    res.render("home", { products })
  },
  addProduct: async (req, res) => {
    res.render("add-product")
  },

  productAdd: async (req, res) => {
    const { name, price, description } = req.body
  const image = req.file ? req.file.filename : null
 await product.create({ name, price, description, image })
 res.redirect('/products')
  }

}