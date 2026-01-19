const express = require("express")
const productController = require("../controllers/productControllers")
const multer = require("multer")
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "/uploads");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});


const upload = multer({ storage });
const router = express.Router()
router.get('/', productController.home)
router.get('/add-product', productController.addProduct)
router.post("/add-product", upload.single("image"), productController.productAdd)
module.exports = router;