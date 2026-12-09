import { Link } from "react-router-dom"
import "./style.css"
import { useContext, useEffect, useState } from "react"
import { Context } from "./context"

export const User = () => {

    const { userid,setuserid } = useContext(Context)
    const[flag,setflag]=useState(false)

    
    const logout = () => {

        localStorage.clear()
        setflag(false)
        setuserid("")
    }

    useEffect(()=>{
    
        if(userid){
            setflag(true)

        }
        else{
            setflag(false)
        } 
    },[userid])



    return (
        <header className="user-header">
            <Link className="user-brand" to="/home" aria-label="AUREL home">
                AUREL<span>.</span>
            </Link>

            <nav className="user-nav" aria-label="User navigation">
                <Link to="/home">Home</Link>
                <Link to="/aboutus">About us</Link>
                <Link to="/contactus">Contact us</Link>
            </nav>

            <div className="user-search" role="search">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="10.8" cy="10.8" r="6.8" />
                    <path d="m16 16 4.2 4.2" />
                </svg>
                <input type="search" placeholder="Search watches" aria-label="Search watches" />
            </div>

            <div className="user-actions">
                <Link className="user-action-link" to="/myorder">
                Orders
                </Link>
                <Link className="user-action-link" to="/checkout">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L20.4 7H6.1" />
                        <circle cx="10" cy="19" r="1.2" />
                        <circle cx="18" cy="19" r="1.2" />
                    </svg>
                    Cart
                </Link>
                {
                    flag ? <button className="user-login-button" onClick={logout}>Logout</button> : <Link to="/" ><button className="user-login-button">Login</button></Link>
                }
            </div>
        </header>
    )
}