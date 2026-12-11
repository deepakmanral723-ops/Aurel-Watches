import { useEffect, useState } from "react"
import { API_URL } from "../config"
import Swal from "sweetalert2"

export const Productlist = () => {

    const [name, setname] = useState("")
    const [cat, setcat] = useState("")
    const [brand, setbrand] = useState("")
    const [pimg, setpimg] = useState("")
    const [price, setprice] = useState("")
    const [saleprice, setsaleprice] = useState("")

    const [cateid, setcateid] = useState([])
    const [brandid, setbrandid] = useState([])

    const getcate = async () => {
        const result = await fetch(`${API_URL}/api/getcat`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setcateid(res.data)

            }
            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }
    }



    const getbrand = async () => {
        const result = await fetch(`${API_URL}/api/getbrand/${cat}`, {
            method: "get"

        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setbrandid(res.data)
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
        if (cat) {
            getbrand()
        }
    }, [cat])
    useEffect(() => {
        getcate()
    }, [])

    const productdetail = async () => {
        const data = new FormData()
        data.append("name", name)
        data.append("cat", cat)
        data.append("brand", brand)
        if (pimg) {
            data.append("pic", pimg)
        }
        data.append("price", price)
        data.append("saleprice", saleprice)

        const result = await fetch(`${API_URL}/api/addproduct`, {
            method: "post",
            body: data

        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

                Swal.fire({
                    title: res.msg,
                    icon: "success"
                })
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
        <main className="product-admin">
            {/* <header className="category-admin-heading">
                <p className="eyebrow">Store management</p>
                <h1>Add a product</h1>
                <p>Give your next timepiece a name, collection, and image.</p>
            </header> */}

            <section className="category-card product-card" aria-labelledby="product-form-title">
                <div className="category-card-heading">
                    <span className="category-card-number">01</span>
                    <div>
                        <h2 id="product-form-title">Product details</h2>
                        <p>Enter the details customers need to find your watch.</p>
                    </div>
                </div>

                <div className="category-form">
                    <div className="category-field">
                        <label htmlFor="product-name">Watch name</label>
                        <input onChange={(a) => setname(a.target.value)} id="product-name" name="productName" type="text" placeholder="e.g. The Signature" />
                    </div>

                    <div className="category-field">
                        <label htmlFor="product-category">Category</label>
                        <select
                            defaultValue=""
                            required
                            id="product-category"
                            name="productCategory"
                            onChange={(a) => { setcat(a.target.value), setbrand("") }} >


                            <option value="" disabled>Select a category</option>
                            {
                                cateid.map((x) =>
                                    <option value={x._id}> {x.Category}</option>
                                )
                            }
                        </select>
                    </div>

                    <div className="category-field">
                        <label htmlFor="product-brand">Brand</label>
                        <select
                            onChange={(a) => setbrand(a.target.value)}
                            id="product-brand"
                            name="productBrand"
                            value={brand}
                        >

                            <option value="" disabled>Select a brand</option>

                            {
                                brandid.map((x) =>
                                    <option key={x._id} value={x._id}>{x.Brand}</option>
                                )
                            }

                        </select>
                    </div>

                    <div className="category-field">
                        <label htmlFor="product-image" >Product image</label>
                        <input onChange={(a) => setpimg(a.target.files[0])} id="product-image" name="productImage" type="file" accept="image/*" />
                        <span className="category-field-hint">Choose a clear image of the product.</span>
                    </div>
                    <div className="category-field">
                        <label htmlFor="product-price">Sale Price</label>
                        <input onChange={(a) => setprice(a.target.value)} id="product-price" name="productName" type="text" placeholder="e.g. 2500" />
                    </div>
                    <div className="category-field">
                        <label htmlFor="product-saleprice">Watch Price</label>
                        <input onChange={(a) => setsaleprice(a.target.value)} id="product-saleprice" name="productName" type="text" placeholder="e.g. 2200" />
                    </div>

                    <button onClick={productdetail} className="category-submit" type="button">
                        Submit product <span aria-hidden="true">→</span>
                    </button>
                </div>
            </section>
        </main>
    )
}