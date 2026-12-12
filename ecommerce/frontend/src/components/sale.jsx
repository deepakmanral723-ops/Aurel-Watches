import { useContext, useEffect, useState } from "react"
import "./style.css"
import { Context } from "./context"
import { useLocation } from "react-router-dom"
import Swal from "sweetalert2"
import { imageUrl } from "../config"


export const Sale = () => {

    const [info, setinfo] = useState([])
    const { userid } = useContext(Context)

    const [firstName, setfirstname] = useState("")
    const [lastname, setlastname] = useState("")
    const [email, setemail] = useState("")

    const location = useLocation()
    const [totalPrice, setTotalPrice] = useState(location.state?.totalprice ?? 0)
    const [tax, settax] = useState(location.state?.tax ?? 0)

    const [phone, setphone] = useState("")
    const [street, setstreet] = useState("")
    const [city, setcity] = useState("")
    const [code, setcode] = useState("")
    const [state, setstate] = useState("")
    const [country, setcountry] = useState("")
    const [payment, setpayment] = useState("")
    

    const Done = () => {
        Swal.fire({
            title: "Order placed",
            text: "You clicked the button!",
            icon: "success"
        });
    }






    const Placeorder = async () => {
        if (!firstName || !lastname || !email || !phone || !street ||
            !city || !state || !code || !country || !payment) {
            Swal.fire({
                title: "Please fill all checkout fields.",
                icon: "warning"
            })
            return false
        }

        const items = info.map(item => ({
            ProductName: item.Pname,
            Quantity: item.Quantity,
            Price: item.Price,
            Img: item.Pimg
        }))

        const data = new FormData()
        data.append("firstname", firstName)
        data.append("lastname", lastname)
        data.append("email", email)
        data.append("phone", phone)
        data.append("street", street)
        data.append("city", city)
        data.append("code", code)
        data.append("state", state)
        data.append("country", country)
        data.append("userid", userid)
        data.append("payment", payment)
        data.append("total", totalPrice)
        data.append("order", JSON.stringify(items))

        const result = await fetch(`${API_URL}/api/sale`, {
            method: "post",
            body: data
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

                Products()
                setTotalPrice(0)
                settax(0)
                Done()
                return true
            }
            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }
        return false
    }

    const Products = async () => {
        const result = await fetch(`${API_URL}/api/getcart/${userid}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

                setinfo(res.data)
            }
            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }

    }
    useEffect(() => { Products() }, [userid])

    const Delete = async () => {
        const result = await fetch(`${API_URL}/api/clearcart/${userid}`, {
            method: "delete"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

            }
            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }
    }










    return (
        <main className="sale-checkout">
            <header className="sale-checkout-header">
                <p className="sale-checkout-eyebrow">AUREL / CHECKOUT</p>
                <h1>Complete your order</h1>
                <p>Just a few details and your next favorite timepiece is on its way.</p>
            </header>

            <div className="sale-checkout-layout">
                <section className="sale-checkout-details" aria-labelledby="sale-details-title">
                    <div className="sale-section-heading">
                        <span>01</span>
                        <div>
                            <p className="sale-checkout-eyebrow">DELIVERY INFORMATION</p>
                            <h2 id="sale-details-title">Billing details</h2>
                        </div>
                    </div>

                    <div className="sale-form-grid">
                        <label className="sale-field">
                            <span>First name</span>
                            <input type="text" name="firstName" placeholder="Your first name" autoComplete="given-name" required onChange={(a) => setfirstname(a.target.value)} />
                        </label>
                        <label className="sale-field">
                            <span>Last name</span>
                            <input type="text" name="lastName" placeholder="Your last name" autoComplete="family-name" required onChange={(a) => setlastname(a.target.value)} />
                        </label>
                        <label className="sale-field sale-field-full">
                            <span>Email address</span>
                            <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required onChange={(a) => setemail(a.target.value)} />
                        </label>
                        <label className="sale-field sale-field-full">
                            <span>Phone number</span>
                            <input type="tel" name="phone" placeholder="+91 00000 00000" autoComplete="tel" required onChange={(a) => setphone(a.target.value)} />
                        </label>
                        <label className="sale-field sale-field-full">
                            <span>Street address</span>
                            <input type="text" name="address" placeholder="House number and street name" autoComplete="street-address" required onChange={(a) => setstreet(a.target.value)} />
                        </label>
                        <label className="sale-field">
                            <span>City</span>
                            <input type="text" name="city" placeholder="Your city" autoComplete="address-level2" required onChange={(a) => setcity(a.target.value)} />
                        </label>
                        <label className="sale-field">
                            <span>State</span>
                            <input type="text" name="state" placeholder="Your state" autoComplete="address-level1" required onChange={(a) => setstate(a.target.value)} />
                        </label>
                        <label className="sale-field">
                            <span>Postcode</span>
                            <input type="text" name="postcode" placeholder="Postal code" autoComplete="postal-code" required onChange={(a) => setcode(a.target.value)} />
                        </label>
                        <label className="sale-field">
                            <span>Country</span>
                            <select name="country" defaultValue="" required onChange={(a) => setcountry(a.target.value)}>
                                <option value="" disabled>Select country</option>
                                <option value="India">India</option>
                                <option value="Other">Other</option>
                            </select>
                        </label>
                        <label className="sale-field sale-field-full">
                            <span>Payment Method</span>
                            <select name="Payment" defaultValue="" required onChange={(a) => setpayment(a.target.value)} >
                                <option value="" disabled>Select Method</option>
                                <option value="Cash">Cash</option>
                                <option value="Upi">Upi</option>
                                <option value="Netbanking">Netbanking</option>
                                <option value="Emi">Emi</option>
                            </select>

                        </label>
                    </div>
                </section>

                <aside className="sale-order-card" aria-labelledby="sale-order-title">
                    <div className="sale-section-heading">
                        <span>02</span>
                        <div>
                            <p className="sale-checkout-eyebrow">READY TO SHIP</p>
                            <h2 id="sale-order-title">Your order</h2>
                        </div>
                    </div>

                    {
                        info.map((a) =>
                            <article className="sale-order-product" key={a._id}>
                                <div className="sale-order-image">
                                    <img src={imageUrl(a.Pimg)} alt="Classic steel watch" />
                                </div>
                                <div className="sale-order-product-info">
                                    <p className="sale-product-label">{a.Pname}</p>
                                    <h3>Classic Steel Watch</h3>
                                    <p>Steel / 38 mm</p>
                                    <span>{a.Quantity}</span>
                                </div>
                                <strong>₹ {a.Price} </strong>
                            </article>
                        )
                    }

                    <div className="sale-order-lines">
                        <div><span>Tax</span><strong>₹{tax}</strong></div>
                        <div><span>Shipping</span><strong className="sale-free-shipping">Complimentary</strong></div>
                    </div>
                    <div className="sale-order-total">
                        <span>Total</span>
                        <strong>₹ {totalPrice}</strong>
                    </div>

                    <div className="sale-payment-note">
                        <span aria-hidden="true">◇</span>
                        <p><strong>Secure checkout</strong><br />Your information is kept private and protected.</p>
                    </div>
                </aside>
                <button onClick={async () => {
                    const placed = await Placeorder()
                    if (placed) Delete()
                }} className="sale-place-order" type="button">Place order <span aria-hidden="true">→</span></button>
                <p className="sale-order-footnote">By placing your order, you agree to our terms and conditions.</p>
            </div>

        </main>
    )
}
import { API_URL } from "../config"
