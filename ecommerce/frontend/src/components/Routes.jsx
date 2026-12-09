import { Category } from "./category"
import Home from "./homepage"
import { Route, Routes } from "react-router-dom"
import Related from "./related"
import { Productlist } from "./products"
import { Brandproducts } from "./brandproducts"
import { Register } from "./register"
import { Login } from "./login"
import { Buynow } from "./buynow"
import { Cart } from "./Cart"
import { Contactus } from "./contactus"
import { Admin } from "./adminheader"
import { Wishlist } from "./wishlist"
import { Aboutus } from "./aboutus"
import { Sale } from "./sale"
import { Dashboard } from "./dashboard"
import {Orderdetail } from "./myorder"

export const Rout = () => {


    return (
        <>
            <Routes>
                <Route path="/home" element={<Home></Home>}></Route>
                <Route path="/products" element={<Productlist></Productlist>}> </Route>
                <Route path="/brandproducts" element={<Brandproducts></Brandproducts>}></Route>
                <Route path="/register" element={<Register></Register>}></Route>
                <Route path="/" element={<Login></Login>}></Route>
                <Route path="/cat" element={<Category></Category>}></Route>
                <Route path="/related" element={<Related></Related>}></Route>
                <Route path="/buynow" element={<Buynow></Buynow>}></Route>
                <Route path="/checkout" element={<Cart></Cart>}></Route>
                <Route path="/contactus" element={<Contactus></Contactus>}></Route>
                {/* <Route path="/admin" element={<Admin></Admin>}></Route> */}
                <Route path="/wish" element={<Wishlist></Wishlist>}></Route>
                <Route path="/aboutus" element={<Aboutus></Aboutus>}></Route>
                <Route path="/sale" element={<Sale></Sale>}></Route>
                <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
                <Route path="/myorder" element={<Orderdetail></Orderdetail>}></Route>

            </Routes>
        </>
    )
}