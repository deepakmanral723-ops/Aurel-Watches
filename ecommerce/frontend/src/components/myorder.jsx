import { useContext, useEffect, useState } from "react"
import "./style.css"
import { Context } from "./context"
import Swal from "sweetalert2"
import { imageUrl } from "../config"

export const Orderdetail = () => {
    const { userid } = useContext(Context)
    const [order, setorder] = useState([])
    const [amount, setamount] = useState(0)
    const addressOrder = order[order.length - 1]

    const record = async () => {
        const result = await fetch(`${API_URL}/api/myorder/${userid}`, {
            method: "get"
        })

        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setorder(res.data)
                setamount(res.data.reduce((total, item) => total + Number(item.Total), 0))
            } else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }
    }

    useEffect(() => { record() }, [userid])

    return (
        <main className="order-page">
            <header className="order-page-heading">
                <div>
                    <p className="order-eyebrow">YOUR ACCOUNT / ORDERS</p>
                    <h1>My orders</h1>
                    <p className="order-subtitle">Your purchases, all in one place.</p>
                </div>
            </header>

            {order.length === 0 ? (
                <div className="order-empty-state">
                    <h2>No orders yet</h2>
                    <p>Your purchases will appear here after checkout.</p>
                </div>
            ) : (
                <div className="order-details-layout">
                    <div className="order-history-list">
                        {order.map((currentOrder) => (
                            <section className="order-card order-purchase-card" key={currentOrder._id}>
                                <div className="order-section-heading">
                                    <div>
                                        <p className="order-eyebrow">ORDER PLACED</p>
                                        <h2>{currentOrder.Date}</h2>
                                    </div>
                                    <span className="order-item-count">
                                        {currentOrder.Order.length} {currentOrder.Order.length === 1 ? "item" : "items"}
                                    </span>
                                </div>

                                {currentOrder.Order.map((item, index) => (
                                    <article className="order-item" key={index}>
                                        <div className="order-item-image">
                                            <img src={imageUrl(item.Img)} alt={item.ProductName} />
                                        </div>
                                        <div className="order-item-info">
                                            <h3>{item.ProductName}</h3>
                                            <span>Quantity: {item.Quantity}</span>
                                        </div>
                                        <strong className="order-item-price">₹{item.Price}</strong>
                                    </article>
                                ))}

                                <div className="order-delivery-status">
                                    <span className="order-delivery-indicator" aria-hidden="true"></span>
                                    <div>
                                        <p className="order-eyebrow">DELIVERY STATUS</p>
                                        <strong>Order received</strong>
                                        <span>We have received your order. Delivery updates will appear here when available.</span>
                                    </div>
                                </div>
                            </section>
                        ))}
                    </div>

                    <div className="order-side-column">
                        {addressOrder && (
                            <section className="order-card order-shipping-card">
                                <div className="order-section-heading">
                                    <div>
                                        <p className="order-eyebrow">DELIVERING TO</p>
                                        <h2>Shipping address</h2>
                                    </div>
                                    <span className="order-address-tag">Delivery</span>
                                </div>
                                <address>
                                    <span><strong>Name:</strong> {addressOrder.Firstname} {addressOrder.Lastname}</span>
                                    <span><strong>Street:</strong> {addressOrder.Street}</span>
                                    <span><strong>City:</strong> {addressOrder.City}</span>
                                    <span><strong>State / Postal code:</strong> {addressOrder.State} {addressOrder.Code}</span>
                                    <span><strong>Country:</strong> {addressOrder.Country}</span>
                                    <span><strong>Phone:</strong> {addressOrder.Phone}</span>
                                </address>
                            </section>
                        )}

                        {addressOrder && (
                            <aside className="order-card order-total-card">
                                <p className="order-eyebrow">PAYMENT SUMMARY</p>
                                <h2>Order summary</h2>
                                <div className="order-total-lines">
                                    <div><span>Payment method</span><strong>{addressOrder.Payment}</strong></div>
                                </div>
                                <div className="order-total-amount">
                                    <span>Total paid</span>
                                    <strong>₹{amount}</strong>
                                </div>
                            </aside>
                        )}
                    </div>
                </div>
            )}
        </main>
    )
}
import { API_URL } from "../config"
