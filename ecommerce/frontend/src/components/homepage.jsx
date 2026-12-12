import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
const heroImage = "/assets/aurel-hero.png"
import { API_URL } from "../config"
import { imageUrl } from "../config"
import Swal from "sweetalert2"

const Home = () => {

    const [data, setdata] = useState([])
    const [products, setproducts] = useState([])

    const getcat = async () => {
        const result = await fetch(`${API_URL}/api/getcat`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                
                setdata(res.data)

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
        getcat();
        showproduct();
    }, [])

    const showproduct = async () => {
        const result = await fetch(`${API_URL}/api/getproduct`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setproducts(res.data)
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
        <div className="storefront">
           

            <main id="home">
                <section className="hero" aria-label="AUREL watch collection">
                    <img
                        className="hero-image"
                        src={heroImage}
                        alt="AUREL watch collection featuring watches from leading brands"
                    />
                </section>


                <section className="collection-strip" id="collection" aria-label="Our collection">
                    <div>
                        <span className="strip-number">01</span>
                        <p><strong>Considered design</strong><br />Quiet details, lasting style.</p>
                    </div>
                    <span className="strip-divider" aria-hidden="true" />
                    <div>
                        <span className="strip-number">02</span>
                        <p><strong>Made for every day</strong><br />Comfort from morning to midnight.</p>
                    </div>
                    <span className="strip-divider" aria-hidden="true" />
                    <div>
                        <span className="strip-number">03</span>
                        <p><strong>Time well spent</strong><br />Quality you can feel, season after season.</p>
                    </div>
                    <a className="text-link" href="#contact">Find your watch <span aria-hidden="true">↗</span></a>
                </section>


                <section className="category-section">
                    <div className="category-section-heading">
                        <p className="eyebrow">Find your style</p>
                        <h2>Shop by category</h2>
                    </div>
                    <div className="category-grid">
                        {
                            data.map((a) =>
                                <Link to={`/related?cid=${a._id}`} className="category-card" key={a._id} >
                                    <img src={imageUrl(a.Catimg)} alt={a.Category} />
                                    <p>{a.Category}</p>
                                </Link>
                            )
                        }
                    </div>
                </section>

                <section className="story-section" id="story">
                    <p className="eyebrow">A slower kind of time</p>
                    <h2>Keep what matters.<br /><em>Wear it every day.</em></h2>
                    <p className="story-description">We believe the best things aren’t made to be replaced. AUREL watches pair considered materials with clean, enduring design—made for wherever the day takes you.</p>
                    <div className="all-products-heading">
                        <p className="eyebrow">AUREL timepieces</p>
                        <h3 id="all-products-title">Explore the collection</h3>
                    </div>
                    <div className="all-products" aria-labelledby="all-products-title">

                        {
                            products.map((item) =>

                                <Link to={`/buynow?sale=${item._id}`} key={item._id}>
                                    <article className="all-product-card" key={item._id}>
                                        <div className="all-product-image">
                                            <img src={imageUrl(item.Productimg)} alt={item.Name} loading="lazy" />
                                            <button  type="button" className="all-product-cart" aria-label="Add to cart" title="Add to cart">
                                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                                    <circle cx="9" cy="20" r="1.5" />
                                                    <circle cx="18" cy="20" r="1.5" />
                                                    <path d="M3 4h2l2.3 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 7H6" />
                                                </svg>
                                            </button>
                                        </div>
                                        <div className="all-product-details">
                                            <h4>{item.Name}</h4>
                                            <p className="all-product-price">₹{item.Price}</p>
                                        </div>
                                    </article>

                                </Link>
                            )
                        }
                    </div>
                </section>
            </main>

            <footer className="site-footer" id="contact">
                <a className="brand footer-brand" href="#home">AUREL<span>.</span></a>
                <p>For all the time that matters.</p>
                <div className="footer-links">
                    <a href="#collection">Collection</a>
                    <a href="#story">Our story</a>
                    <a href="/contactus">Get in touch</a>
                </div>
                <span className="copyright">© 2026 AUREL WATCH CO.</span>
            </footer>
        </div>
    )
}

export default Home
