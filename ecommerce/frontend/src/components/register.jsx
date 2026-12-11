import { useState } from "react"
import "./style.css"
import { API_URL } from "../config"
import Swal from "sweetalert2"

export const Register = () => {

    const [name, setname] = useState("")
    const [lastname, setlastname] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")


    const submit = async () => {
        const data = new FormData()
        data.append("name", name)
        data.append("lastname", lastname)
        data.append("email", email)
        data.append("password", password)


        const result = await fetch(`${API_URL}/api/signup`, {
            method: "post",
            body: data
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

                // setname(" ")
                // setlastname(" ")
                // setemail(" ")
                // setpassword("")
                Swal.fire({
                    title: res.msg,
                    icon: "success"
                })
            }
            else if (res.statuscode === 2) {
                Swal.fire({
                    title: res.msg,
                    icon: "warning"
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
        <>
            <div className="register-page">
                <div className="register-content">
                    <div className="register-brand" aria-label="AUREL">
                        AUREL<span>.</span>
                    </div>
                    <p className="register-tagline">For all the time that matters.</p>
                    <section className="register-card">
                        <p className="register-eyebrow">Welcome</p>
                        <h1>Create your account</h1>
                        <p className="register-description">Enter your details to get started.</p>
                        <div className="register-fields">
                            <div className="register-field">
                                <label htmlFor="name">Name</label>
                                <input id="name" value={name} onChange={(a) => setname(a.target.value)} placeholder="Enter your first name" type="text" />
                            </div>
                            <div className="register-field">
                                <label htmlFor="lastname">Last name</label>
                                <input id="lastname" value={lastname} type="text" onChange={(a) => setlastname(a.target.value)} placeholder="Enter your last name" />
                            </div>
                            <div className="register-field">
                                <label htmlFor="email">Email</label>
                                <input id="email" value={email} type="email" onChange={(a) => setemail(a.target.value)} placeholder="you@example.com" />
                            </div>
                            <div className="register-field">
                                <label htmlFor="password">Password</label>
                                <input id="password" value={password} type="password" onChange={(a) => setpassword(a.target.value)} placeholder="Create a password" />
                            </div>
                        </div>
                        <button onClick={submit} className="register-submit" type="button">Create Account</button>
                        Already have an account ?<a href="/" className="login-p"> Login Now</a>
                    </section>
                </div>
            </div>
        </>
    )
}