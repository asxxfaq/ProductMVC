const express = require("express");
const mongoose = require("mongoose");
const productRoute = require("./routes/productRoute");
const ejs = require("ejs");


const mongoURL = 'mongodb+srv://asxxfaq:Ashfaqash1234@cluster0.ydhwyye.mongodb.net/sampleproducts'
mongoose.connect(mongoURL)
    .then(() => console.log("connected to mongoDB"))
    .catch((err) => console.log(err)
    )


const app = express();
PORT = 3000
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/uploads",express.static("uploads"))

app.get("/", (req, res) => {
    res.send("hello world")
})
app.use('/products',productRoute);

app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`)

})