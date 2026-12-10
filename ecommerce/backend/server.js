require("dotenv").config()

const mongoose = require("mongoose")
const cors = require("cors")
const express = require("express")
const multer = require("multer")
const path = require("path")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const key = process.env.JWT_SECRET || "local-development-secret"



const app = express()
const frontendOrigin = process.env.FRONTEND_URL?.replace(/\/+$/, "")
const allowedOrigins = [
    "https://aurel-watches-vert.vercel.app",
    frontendOrigin
].filter((origin, index, origins) => origin && origins.indexOf(origin) === index)


app.use(cors({
    origin: allowedOrigins
}))
app.use(express.json())
app.use("/uploads", express.static(path.join(__dirname, "../frontend/public/uploads")))

const PORT = process.env.PORT || 9000

async function startServer() {
    const mongoUri = process.env.MONGODB_URI
    if (!mongoUri) {
        throw new Error("Missing required environment variable: MONGODB_URI")
    }

    await mongoose.connect(mongoUri)
    console.log("database connected")

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`)
    })
}

startServer().catch((err) => {
    console.error("Failed to start server:", err)
    process.exit(1)
})



var pic;
const gallery = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../frontend/public/uploads"))
    },
    filename: (req, file, cb) => {
        pic = Date.now() + "-" + file.originalname,
            cb(null, pic)
    }
})
const upload = multer({ storage: gallery })



const Register = mongoose.Schema({
    Name: String,
    Lastname: String,
    Email: String,
    Password: String,
    Usertype: String
})
const Registermodel = mongoose.model("Registers", Register, "Registers")

app.post("/api/signup", upload.none(), async (req, res) => {
    const hash = bcrypt.hashSync(req.body.password, 10)

    const exist = await Registermodel.findOne({ Email: req.body.email })
    if (exist) {
        res.send({ statuscode: 2, msg: "email already used" })
    }
    else {
        const result = await Registermodel({
            Name: req.body.name,
            Lastname: req.body.lastname,
            Email: req.body.email,
            Password: hash,
            Usertype: "User"
        })
        if (result) {
            const response = await result.save()
            if (response) {
                res.send({ statuscode: 1, msg: "Account created" })
            }
            else {
                res.send({ statuscode: 0, msg: "error in signup " })
            }
        }
    }


})
app.get("/api/totaluser", async (req, res) => {
    const result = await Registermodel.find()
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "total user" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in total user" })
    }
})

app.post("/api/login", upload.none(), async (req, res) => {

    const result = await Registermodel.findOne({ Email: req.body.email })


    if (result) {
        const cpass = bcrypt.compareSync(req.body.password, result.Password)
        if (cpass === true) {
            let token = jwt.sign({
                id: result._id, email: result.Email, utype: result.Usertype
            }, key, { expiresIn: "1h" })
            res.send({ statuscode: 1, msg: "user login successfully ", data: result, jwttoken: token })
        }
        else {
            res.send({ statuscode: 0, msg: "password not matched" })
        }
    }
    else {
        res.send({ statuscode: 0, msg: "user not found" })
    }

})



const Categorys = mongoose.Schema({
    Category: String,
    Catimg: String
})
const Catmodel = mongoose.model("Category", Categorys, "Category")

app.post("/api/category", upload.single("pic"), async (req, res) => {
    const result = await Catmodel({
        Category: req.body.category,
        Catimg: pic
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "category post" })
        }
        else {
            res.send({ statuscode: 0, msg: "post error" })
        }
    }
})

app.get("/api/getcat", async (req, res) => {
    const result = await Catmodel.find()
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "get brand category" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in getmethod" })
    }
})

const Brands = mongoose.Schema({
    Category: String,
    Brand: String,
    Bimg: String
})
const Brandmodel = mongoose.model("Brand", Brands, "Brand")
app.post("/api/brand", upload.single("pic"), async (req, res) => {

    const result = await Brandmodel({
        Category: req.body.category,
        Brand: req.body.brand,
        Bimg: pic

    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "brand post" })
        }
        else {
            res.send({ statuscode: 0, msg: "error in brand" })
        }
    }
})
app.get("/api/getbrand/:id", async (req, res) => {
    const result = await Brandmodel.find({ Category: req.params.id })


    if (result.length > 0) {
        res.send({ statuscode: 1, data: result, msg: "brand get" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in get brand" })
    }
})

const Products = mongoose.Schema({
    Name: String,
    Category: String,
    Brand: String,
    Productimg: String,
    Price: String,
    Saleprice: String
})

const Productmodel = mongoose.model("Product", Products, "Product")
app.post("/api/addproduct", upload.single("pic"), async (req, res) => {
    const result = await Productmodel({
        Name: req.body.name,
        Category: req.body.cat,
        Brand: req.body.brand,
        Productimg: pic,
        Price: req.body.price,
        Saleprice: req.body.saleprice
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "products post success" })
        }
        else {
            res.send({ statuscode: 0, msg: "error in products " })
        }
    }
})
app.get("/api/getproduct", async (req, res) => {
    const result = await Productmodel.find()
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "products get success" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in getproducts" })
    }
})
app.get("/api/getbybrand/:id", async (req, res) => {
    const result = await Productmodel.find({ Brand: req.params.id })
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "products by brands" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in brands by products" })
    }
})

app.get("/api/buynow/:id", async (req, res) => {
    const result = await Productmodel.find({ _id: req.params.id })
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "product added in cart" })
    }
    else {
        res.send({ statuscode: 0, msg: "buy now error" })
    }
})

const Cart = mongoose.Schema({
    Pname: String,
    Pimg: String,
    Pid: String,
    Price: String,
    Quantity: String,
    Userid: String
})
const Cartmodel = mongoose.model("Carts", Cart, "Carts")

app.post("/api/postcart", upload.none(), async (req, res) => {
    const exist = await Cartmodel.findOne({
        Pid: req.body.pid,
        Userid: req.body.userid
    })

    if (exist) {
        res.send({ statuscode: 2, msg: "item already in your cart" })
    }
    else {
        const result = await Cartmodel({
            Pname: req.body.pname,
            Pid: req.body.pid,
            Pimg: req.body.pic,
            Price: req.body.price,
            Quantity: req.body.qty,
            Userid: req.body.userid
        })
        if (result) {
            const response = await result.save()
            if (response) {
                res.send({ statuscode: 1, msg: "product added in cart" })
            }
            else {
                res.send({ statuscode: 0, msg: "error in cart post" })
            }
        }
    }
}
)
app.get("/api/getcart/:id", async (req, res) => {

    const result = await Cartmodel.find({ Userid: req.params.id })
    if (result) {
        res.send({ statuscode: 1, msg: "cart get", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "error in cart get" })
    }
})

app.put("/api/updateqty/:id", async (req, res) => {
    const result = await Cartmodel.updateOne({ _id: req.params.id }, { $set: { Quantity: req.body.nqty } })
    if (result.modifiedCount > 0) {
        res.send({ statuscode: 1, msg: "qty update" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in update qty" })
    }

})


app.delete("/api/deletecart/:id", async (req, res) => {
    const result = await Cartmodel.deleteOne({ _id: req.params.id })
    if (result.deletedCount > 0) {
        res.send({ statuscode: 1, msg: "item delete" })
    }
    else {
        res.send({
            statuscode: 0, msg: "error in delete"
        })
    }
})
app.delete("/api/clearcart/:id", async (req, res) => {
    const result = await Cartmodel.deleteMany({ Userid: req.params.id })
    if (result.deletedCount > 0) {
        res.send({ statuscode: 1, msg: "clear cart" })
    }
    else {
        res.send({
            statuscode: 0, msg: "error in clear cart"
        })
    }
})


const Wish = mongoose.Schema({
    Pname: String,
    Pimg: String,
    Pid: String,
    Price: String,
    Userid: String
})
const Wishmodel = mongoose.model("wishs", Wish, "Wishs")
app.post("/api/wishlist", upload.none(), async (req, res) => {
    const result = await Wishmodel({
        Pname: req.body.pname,
        Pimg: req.body.pic,
        Pid: req.body.pid,
        Price: req.body.price,
        Userid: req.body.userid
    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "item added in wish list" })
        }
        else {
            res.send({ statuscode: 0, msg: "error in wishlist" })
        }
    }
})
app.get("/api/getwishlist/:id", async (req, res) => {
    const result = await Wishmodel.find({ Userid: req.params.id })
    if (result) {
        res.send({
            statuscode: 1, msg: "get wishlist", data: result
        })
    }
    else {
        res.send({
            statuscode: 0, msg: "error in get wishlist"
        })
    }
})
app.delete("/api/deleteitem/:id", async (req, res) => {
    const result = await Wishmodel.deleteOne({ _id: req.params.id })
    if (result.deletedCount > 0) {
        res.send({ statuscode: 1, msg: "item delete" })
    }
    else {
        res.send({
            statuscode: 0, msg: "error in delete wishlist"
        })
    }
})

const Sale = mongoose.Schema({
    Firstname: String,
    Lastname: String,
    Email: String,
    Phone: String,
    Street: String,
    City: String,
    Code: String,
    State: String,
    Userid: String,
    Country: String,
    Payment: String,
    Total: Number,
    Date: String,
    Order: [{ ProductName: String, Price: String, Img: String, Quantity: String }]
})
const Salemodel = mongoose.model("Sales", Sale, "Sales")
app.post("/api/sale", upload.none(), async (req, res) => {
    const result = await Salemodel({
        Firstname: req.body.firstname,
        Lastname: req.body.lastname,
        Email: req.body.email,
        Phone: req.body.phone,
        Userid: req.body.userid,
        Street: req.body.street,
        City: req.body.city,
        Code: req.body.code,
        State: req.body.state,
        Country: req.body.country,
        Payment: req.body.payment,
        Total: req.body.total,
        Date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'long', year: 'numeric', }),


        Order: JSON.parse(req.body.order),

    })
    if (result) {
        const response = await result.save()
        if (response) {
            res.send({ statuscode: 1, msg: "address saved" })

        }
        else {
            res.send({ statuscode: 0, msg: "error in sale detail" })
        }
    }
})

app.get("/api/orderlist", async (req, res) => {
    const result = await Salemodel.find()
    if (result) {
        res.send({ statuscode: 1, msg: "orderlist", data: result })
    }
    else {
        res.send({ statuscode: 0, msg: "error in orderlist" })
    }

})
app.get("/api/myorder/:id", upload.single("pic"), async (req, res) => {
    const result = await Salemodel.find({ Userid: req.params.id })
    if (result) {
        res.send({ statuscode: 1, data: result, msg: "your order" })
    }
    else {
        res.send({ statuscode: 0, msg: "error in my order" })
    }
})