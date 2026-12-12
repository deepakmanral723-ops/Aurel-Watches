import { useContext, useEffect, useState } from "react"
import { Context } from "./context"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import { imageUrl } from "../config"

export const Wishlist = () => {

    const [wishl, setwishl] = useState([])
    const { userid } = useContext(Context)

    const navigate = useNavigate()

    const show = async () => {
        const result = await fetch(`${API_URL}/api/getwishlist/${userid}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setwishl(res.data)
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
        show()
    }, [userid])

    const remove = async (id) => {
        const result = await fetch(`${API_URL}/api/deleteitem/${id}`, {
            method: "delete"
        })
        const res = await result.json()
        if (res.statuscode === 1) {

            show()
        }
        else {
            Swal.fire({
                title: res.msg,
                icon: "error"
            })
        }
    }

    const Cart = async (items) => {

        const info = new FormData()
        info.append("pname", items.Pname)
        info.append("pic", items.Pimg)
        info.append("price", items.Price)
        info.append("pid", items.Pid)
        info.append("qty", 1)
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

            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }

    }

    return (
        <main className="wishlist-page">
            <section className="wishlist-heading" aria-labelledby="wishlist-title">
                <div>
                    <p className="wishlist-eyebrow">Saved collection</p>
                    <h1 id="wishlist-title">My wishlist</h1>
                </div>
                <p className="wishlist-count">{wishl.length} pieces</p>
            </section>

            <section className="wishlist-grid" aria-label="Wishlist products">

                {
                    wishl.map((a) =>
                        <article className="wishlist-card" key={a._id}>
                            <div className="wishlist-image">
                                <span className="wishlist-tag">New</span>
                                <button onClick={() => remove(a._id)} className="wishlist-remove" type="button" aria-label="Remove Midnight Steel from wishlist">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
                                    </svg>
                                </button>
                                <img src={imageUrl(a.Pimg)} alt={a.Pname} />
                            </div>
                            <div className="wishlist-card-info">
                                <p className="wishlist-brand">AUREL ESSENTIAL</p>
                                <h2>{a.Pname}</h2>
                                <p className="wishlist-reference">Automatic · 40 mm</p>
                                <div className="wishlist-card-footer">
                                    <strong>₹ {a.Price}</strong>
                                    <button type="button" onClick={() => Cart(a)}>Add to cart <span aria-hidden="true">→</span></button>
                                </div>
                            </div>
                        </article>
                    )
                }

            </section>
        </main>
    )
}
import { API_URL } from "../config"
