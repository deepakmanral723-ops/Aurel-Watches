import { useEffect, useState } from "react"
import { API_URL } from "../config"
import Swal from "sweetalert2"

export const Category = () => {

    const [category, setcategory] = useState("")
    const [catimg, setcatimg] = useState("")
    const [cdata, setcdata] = useState([])

    const [brandcategory, setbrandcategory] = useState("")
    const [brand, setbrand] = useState("")
    const [bimg, setbimg] = useState("")

    const store = async () => {
        const data = new FormData()
        data.append("category", category)
        data.append("pic", catimg)

        const result = await fetch(`${API_URL}/api/category`, {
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


    useEffect(() => {
        getcat()
    }, [])


    const getcat = async () => {
        const result = await fetch(`${API_URL}/api/getcat`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
               
                setcdata(res.data)
            }
            else {
                Swal.fire({
                    title: res.msg,
                    icon: "error"
                })
            }
        }
    }
    const store2 = async () => {
        const item = new FormData()
        item.append("category", brandcategory)
        item.append("brand", brand)
        item.append("pic", bimg)

        const result = await fetch(`${API_URL}/api/brand`, {
            method: "post",
            body: item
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
        <main className="category-admin">
            <header className="category-admin-heading">
                <p className="eyebrow">Store management</p>
                <h1>Categories &amp; brands</h1>
                <p>Organize your products with clear names and images.</p>
            </header>

            <div className="category-form-grid">
                <section className="category-card" aria-labelledby="category-form-title">
                    <div className="category-card-heading">
                        <span className="category-card-number">01</span>
                        <div>
                            <h2 id="category-form-title">Add a category</h2>
                            <p>Create a collection for your products.</p>
                        </div>
                    </div>

                    <div className="category-form">
                        <div className="category-field">
                            <label htmlFor="category-name">Category name</label>
                            <input onChange={(a) => setcategory(a.target.value)} id="category-name" name="categoryName" type="text" placeholder="e.g. Watches" />
                        </div>
                        <div className="category-field">
                            <label htmlFor="category-image">Category image</label>
                            <input onChange={(a) => setcatimg(a.target.files[0])} id="category-image" name="categoryImage" type="file" accept="image/*" />
                            <span className="category-field-hint">Choose an image to represent this category.</span>
                        </div>
                        <button onClick={store} className="category-submit" type="button">Submit category <span aria-hidden="true">→</span></button>
                    </div>
                </section>

                <section className="category-card" aria-labelledby="brand-form-title">
                    <div className="category-card-heading">
                        <span className="category-card-number">02</span>
                        <div>
                            <h2 id="brand-form-title">Add a brand</h2>
                            <p>Choose a brand and add its image.</p>
                        </div>
                    </div>

                    <div className="category-form">
                        <div className="category-field">
                            <label htmlFor="brand-category">Category</label>
                            <select onChange={(a) => setbrandcategory(a.target.value)} id="brand-category" name="brandCategory" defaultValue="">
                                <option value="" disabled>Select a category</option>



                                {
                                    cdata.map((a, index) =>
                                        <option key={index} value={a._id} >{a.Category}
                                        </option>
                                    )
                                }



                            </select>
                        </div>
                        <div className="category-field">
                            <label htmlFor="brand-name">Brand name</label>
                            <input onChange={(a) => setbrand(a.target.value)} id="brand-name" name="brandName" type="text" placeholder="e.g. AUREL" />
                        </div>
                        <div className="category-field">
                            <label htmlFor="brand-image">Brand image</label>
                            <input onChange={(a) => setbimg(a.target.files[0])} id="brand-image" name="brandImage" type="file" accept="image/*" />
                        </div>
                        <button onClick={store2} className="category-submit" type="button">Submit brand <span aria-hidden="true">→</span></button>
                    </div>
                </section>
            </div>
        </main>
    )
}