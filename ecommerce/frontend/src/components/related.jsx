import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import Swal from "sweetalert2"
import { imageUrl } from "../config"

const Related = () => {

    const [cid] = useSearchParams()
    const catid = cid.get("cid")

    
    const [brand, setbrand] = useState([])

    const show = async () => {
        const result = await fetch(`${API_URL}/api/getbrand/${catid}`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setbrand(res.data)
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
    }, [])


    return (
        <div className="storefront">
            {/* <header className="site-header">
                <Link className="brand" to="/" aria-label="AUREL home">AUREL<span>.</span></Link>
                <nav className="main-nav" aria-label="Main navigation">
                    <Link to="/">Home</Link>
                    <a href="#categories">Categories</a>
                    <a href="#contact">Contact</a>
                </nav>
            </header> */}

            <main className="related-page" id="categories">
                <section className="related-heading">
                    <p className="eyebrow"><span /> The AUREL collection</p>
                    <h1>Shop by category</h1>
                    <p>Explore our collections and find the style that feels like you.</p>
                </section>

                <section className="related-grid" aria-label="Product categories">

                    {
                        brand.map((a) =>
                            <Link to={`/brandproducts?bid=${a._id}`} key={a._id}>
                                <article className="related-card" key={a._id}>
                                    <img src={imageUrl(a.Bimg)} />
                                    <div className="related-card-copy">
                                        <h2>{a.Brand}</h2>
                                    </div>
                                </article>
                            </Link>
                        )
                    }

                </section>
            </main>

            <footer className="site-footer" id="contact">
                <Link className="brand footer-brand" to="/">AUREL<span>.</span></Link>
                <p>For all the time that matters.</p>
                <div className="footer-links">
                    <Link to="/home">Home</Link>
                    <a href="#categories">Categories</a>
                </div>
                <span className="copyright">© 2026 AUREL WATCH CO.</span>
            </footer>
        </div>
    )
}

export default Related
import { API_URL } from "../config"
