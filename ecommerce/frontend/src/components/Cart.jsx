import { useContext, useEffect, useState } from "react"
import { Context } from "./context"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import { imageUrl } from "../config"

export const Cart = () => {

    const [detail, setdetail] = useState([])
    const { userid } = useContext(Context)
    const navigate = useNavigate()

    const checkout = async () => {

        const result = await fetch(`${API_URL}/api/getcart/${userid}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setdetail(res.data)


            }
            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }

    }
    useEffect(() => {
        checkout()
    }, [userid])


    const remove = async (id) => {
        const result = await fetch(`${API_URL}/api/deletecart/${id}`, {
            method: "delete"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                checkout()
            }
            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }
    }
    const updateqty = async (index, change) => {
        const item = detail[index]
        if (!item) return

        const newqty = Number(item.Quantity) + Number(change)
        if (newqty < 1) return

        const success = await update(item._id, newqty)
        if (success) checkout()
    }

    const update = async (id, quantity) => {
        const result = await fetch(`${API_URL}/api/updateqty/${id}`, {
            method: "put",
            body: JSON.stringify({ nqty: quantity }),
            headers: { "Content-type": "application/json" }
        })
        const res = await result.json()
        if (res.statuscode === 1) {
            return true
            
        }
        Swal.fire({
            title: res.msg,
            icon: "error"
        })
        return false
    }


    const total = detail.reduce((sum, a) => sum + (a.Price * a.Quantity), 0)
    const tax = total * 0.05
    const grandtotal = total + tax




    return (
        <main className="checkout-page">

            <div className="checkout-layout">
                <section className="checkout-items" aria-labelledby="cart-title">
                    <div className="checkout-heading">
                        <div>
                            <p className="checkout-eyebrow">Your selection</p>
                            <h1 id="cart-title">Shopping cart</h1>
                        </div>
                        <span> {detail.length} items</span>
                    </div>



                    {
                        detail.map((a, index) =>
                            <article className="checkout-product" key={a._id}>
                                <div className="checkout-product-image">
                                    <img src={imageUrl(a.Pimg)} alt="Minimal men's watch" />
                                </div>
                                <div className="checkout-product-info">
                                    <p className="checkout-product-brand">AUREL ESSENTIAL</p>
                                    <h2> {a.Pname}</h2>
                                    <p>Black / 38 mm</p>
                                    <button className="checkout-remove" type="button" onClick={() => remove(a._id)}>Remove</button>
                                </div>
                                <div className="checkout-quantity" aria-label="Quantity">
                                    <button type="button" aria-label="Decrease quantity" onClick={() => updateqty(index, -1)}>−</button>
                                    <span>{a.Quantity} </span>
                                    <button type="button" aria-label="Increase quantity" onClick={() => updateqty(index, 1)}>+</button>
                                </div>
                                <strong className="checkout-price">₹ {a.Price * a.Quantity}   </strong>
                            </article>
                        )
                    }



                </section>

                <aside className="checkout-summary" aria-label="Order summary">
                    <p className="checkout-eyebrow">Order summary</p>
                    <h2>Order details</h2>

                    <div className="checkout-summary-row">
                        <span>Subtotal</span>
                        <strong>₹ {total}</strong>
                    </div>
                    <div className="checkout-summary-row">
                        <span>Shipping</span>
                        <strong>Complimentary</strong>
                    </div>
                    <div className="checkout-summary-row">
                        <span>Estimated tax</span>
                        <strong>₹ {tax}</strong>
                    </div>

                    <div className="checkout-total">
                        <span>Total</span>
                        <strong>₹ {grandtotal}</strong>
                    </div>

                    <button onClick={async () => {
                        navigate("/sale", { state: { totalprice: grandtotal, tax: tax } })
                    }} className="checkout-submit " type="button">
                        Proceed to checkout <span aria-hidden="true">→</span>
                    </button>

                    <div className="checkout-promise">
                        <span aria-hidden="true">◇</span>
                        <p><strong>Secure checkout</strong><br />Your payment information is protected.</p>
                    </div>
                </aside>
            </div>
        </main >
    )
}
import { API_URL } from "../config"
