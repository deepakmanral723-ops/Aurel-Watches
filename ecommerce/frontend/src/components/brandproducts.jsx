import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import Swal from "sweetalert2"
import { imageUrl } from "../config"

export const Brandproducts = () => {
    const [searchParams] = useSearchParams()
    const brandId = searchParams.get("bid")
    const [products, setProducts] = useState([])

    useEffect(() => {
        const getProducts = async () => {
            if (!brandId) return
            try {
                const response = await fetch(`${API_URL}/api/getbybrand/${brandId}`)
                const result = await response.json()
                if (result.statuscode !== 1) throw new Error(result.msg)
                setProducts(result.data)
            } catch (error) {
                Swal.fire({
                    title: error.message || "Could not load products.",
                    icon: "error"
                })
            }
        }

        getProducts()
    }, [brandId])

    return (
        <div className="storefront">


            <main className="brand-products-page">
                <section className="brand-products-heading">
                    <p className="eyebrow"><span /> The AUREL collection</p>
                    <h1>Explore the collection</h1>
                    <p>Discover considered timepieces, made for every day.</p>
                </section>

                {products.length === 0 ? (
                    <p className="brand-products-message">There are no products in this collection yet.</p>
                ) : (
                    <section className="brand-products-grid" aria-label="Brand products">
                        {
                            products.map((product) => (
                                <Link key={product._id} to={`/buynow?sale=${product._id}`}>
                                    <article className="brand-product-card" key={product._id}>
                                        <div className="brand-product-image">
                                            <img
                                                src={imageUrl(product.Productimg)}
                                                alt={product.Name}
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="brand-product-details">
                                            <h2>{product.Name}</h2>
                                            <p className="brand-product-price">
                                                {product.Saleprice && product.Saleprice !== product.Price && (
                                                    <span className="brand-product-original-price">₹{product.Price}</span>
                                                )}
                                                <span>₹{product.Saleprice || product.Price}</span>
                                            </p>
                                        </div>
                                    </article>
                                </Link>
                            ))}
                    </section>
                )}
            </main>

            <footer className="site-footer" id="contact">
                <Link className="brand footer-brand" to="/">AUREL<span>.</span></Link>
                <p>For all the time that matters.</p>
                <div className="footer-links">
                    <Link to="/home">Home</Link>
                    <Link to="/related">Categories</Link>
                </div>
                <span className="copyright">© 2026 AUREL WATCH CO.</span>
            </footer>
        </div>
    )
}
import { API_URL } from "../config"
