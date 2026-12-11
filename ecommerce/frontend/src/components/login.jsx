import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom";
import { Context } from "./context"
import "./style.css"
import Swal from "sweetalert2"
import { API_URL } from "../config"

export const Login = () => {

    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const navigate = useNavigate()
    const { setuserid } = useContext(Context)
    const { setutype } = useContext(Context)

    const Welcome = () => {
        Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
            }
        }).fire({
            icon: "success",
            title: "Signed in successfully"
        });
    }



    const login = async () => {
        const detail = new FormData()
        detail.append("email", email)
        detail.append("password", password)


        const result = await fetch(`${API_URL}/api/login`, {
            method: "post",
            body: detail
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
               
                localStorage.setItem("keyname", JSON.stringify(res.jwttoken))

                const payload = res.jwttoken.split(".")[1]
                const encoded = payload.replace(/-/g, "+").replace(/_/g, "/")
                const decoded = JSON.parse(atob(encoded))
                setuserid(decoded.id)
                setutype(res.data.Usertype)
                navigate("/home")
                Welcome()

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
            <div className="register-page login-page">
                <div className="register-content">
                    <div className="register-brand" aria-label="AUREL">
                        AUREL<span>.</span>
                    </div>
                    <p className="register-tagline">For all the time that matters.</p>
                    <section className="register-card">
                        <p className="register-eyebrow">Welcome back</p>
                        <h1>Sign in to your account</h1>
                        <p className="register-description">Enter your details to continue.</p>
                        <div className="register-fields">
                            <div className="register-field">
                                <label htmlFor="email">Email</label>
                                <input id="email" type="text" placeholder="you@example.com" onChange={(a) => setemail(a.target.value)} />
                            </div>
                            <div className="register-field">
                                <label htmlFor="password">Password</label>
                                <input id="password" type="password" placeholder="Enter your password" onChange={(a) => setpassword(a.target.value)} />
                            </div>
                        </div>
                        <button className="register-submit" type="button" onClick={login}>Log in</button>
                        <a href="/register"> <button className="register-submit" type="button">Create account</button></a>

                    </section>
                </div>
            </div>
        </>
    )
}