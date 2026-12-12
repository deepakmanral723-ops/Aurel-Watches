import { useContext, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Context } from "./context";
import Swal from "sweetalert2"
import { imageUrl } from "../config"

export const Buynow = () => {

    const [quantity, setquantity] = useState(1)
    const [purchase, setpurchase] = useState([])

    const [sale] = useSearchParams()
    const sd = sale.get("sale")

    const product = purchase[0]
    const navigate = useNavigate()

    const { userid } = useContext(Context)

    const buy = async () => {
        const result = await fetch(`${API_URL}/api/buynow/${sd}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setpurchase(res.data)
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
        buy()
    }, [sd])


    const increasequantity = () => {
        setquantity((currentQuantity) => currentQuantity + 1)
    };

    const decreasequantity = () => {
        setquantity((currentQuantity) => Math.max(1, currentQuantity - 1))
    };


    const Cart = async () => {
        const info = new FormData()
        info.append("pname", product.Name)
        info.append("pic", product.Productimg)
        info.append("price", product.Saleprice)
        info.append("qty", quantity)
        info.append("pid", product._id)
        info.append("userid", userid)
        
        const result = await fetch(`${API_URL}/api/postcart`, {
            method: "post",
            body: info
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

                navigate("/checkout")

            }
            else if (res.statuscode === 2) {
                Swal.fire({
                    title: res.msg,
                    icon: "warning"
                })
                navigate("/checkout")
            }

            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }

    }


    const Wishlists = async () => {
        const wish = new FormData()
        wish.append("pname", product.Name)
        wish.append("pic", product.Productimg)
        wish.append("price", product.Saleprice)
        wish.append("pid", product._id)
        wish.append("userid", userid)

        const result = await fetch(`${API_URL}/api/wishlist`, {
            method: "post",
            body: wish
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

                navigate("/wish")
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
        <>
            {
                purchase.map((a) =>
                    <main className="buy-now-page">
                        <nav className="buy-now-breadcrumb" aria-label="Breadcrumb">
                            <a href="/home">Home</a>
                            <span aria-hidden="true">/</span>
                            <span>Shop</span>
                            <span aria-hidden="true">/</span>
                            <span aria-current="page">Steel Watch</span>
                        </nav>

                        <section className="buy-now-product" aria-labelledby="buy-now-title">
                            <div className="product-image">
                                <img
                                    src={imageUrl(a.Productimg)}
                                />
                            </div>

                            <div className="product-details">
                                <p className="eyebrow"><span /> AUREL timepieces</p>
                                <p className="buy-now-category">CLASSIC COLLECTION</p>
                                <div className="buy-now-title-row">
                                    <h1 id="buy-now-title">{a.Name}</h1>
                                    <button onClick={Wishlists} className="buy-now-wishlist" type="button" aria-label="Add to wishlist">
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
                                        </svg>
                                    </button>
                                </div>
                                <p className="buy-now-price">₹ {a.Saleprice}</p>
                                <p className="buy-now-description">
                                    A refined everyday timepiece with a polished steel finish and
                                    timeless, versatile design.
                                </p>

                                <p className="buy-now-availability">
                                    <span aria-hidden="true" /> In stock and ready to ship
                                </p>

                                <div className="buy-now-quantity">
                                    <span>Quantity</span>
                                    <div className="buy-now-quantity-control" aria-label="Quantity">
                                        <button onClick={decreasequantity} type="button" aria-label="Decrease quantity" >−</button>
                                        <span > {quantity}</span>
                                        <button onClick={increasequantity} type="button" aria-label="Increase quantity">+</button>
                                    </div>
                                </div>
                                <div className="total-payments">
                                    <p>Total payment</p>
                                    <p>₹ {a.Saleprice * quantity}</p>
                                </div>

                                <button onClick={Cart} className="buy-now-add-button" type="button">
                                    Add to cart <span aria-hidden="true">→</span>
                                </button>
                                <p className="buy-now-note">Complimentary shipping on every order.</p>
                            </div>
                        </section>
                    </main>
                )
            }
        </>
    )
}
import { API_URL } from "../config"
