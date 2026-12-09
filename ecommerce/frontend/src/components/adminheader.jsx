import { useState } from "react"
import "./style.css"
import { useNavigate } from "react-router-dom"

export const Admin = () => {
    const [active, setActive] = useState("Dashboard")
    const [menuOpen, setMenuOpen] = useState(false)
    const navigate = useNavigate()

    const clear = () => {
        localStorage.clear()

    }
    return (
        <header className="admin-header">
            <div className="admin-brand" aria-label="Aurel admin">
                <span className="admin-brand-mark" aria-hidden="true">A</span>
               <a href="/home"> <span>AUREL<span className="admin-brand-dot">.</span></span></a>
            </div>

            <nav className={`admin-nav ${menuOpen ? "open" : ""}`} aria-label="Admin navigation">
                <button
                    type="button"
                    className={`admin-nav-button ${active === "Dashboard" ? "active" : ""}`}
                    onClick={() => {
                        setActive("Dashboard")
                        setMenuOpen(false)
                        navigate("/dashboard")
                    }}
                >
                    Dashboard
                </button>
                <button
                    type="button"
                    className={`admin-nav-button ${active === "Category" ? "active" : ""}`}
                    onClick={() => {
                        setActive("Category")
                        setMenuOpen(false)
                        navigate("/cat")
                    }}
                >
                    Category
                </button>
                <button
                    type="button"
                    className={`admin-nav-button ${active === "Products" ? "active" : ""}`}
                    onClick={() => {
                        setActive("Products")
                        setMenuOpen(false)
                        navigate("/products")
                    }}
                >
                    Products
                </button>
                <button
                    type="button"
                    className={`admin-nav-button ${active === "Logout" ? "active" : ""}`}
                    onClick={() => {
                        setActive("Logout")
                        setMenuOpen(false)
                        clear()
                        navigate("/")
                    }}
                >
                    Logout
                </button>
            </nav>

            <div className="admin-actions">
                <button className="admin-icon-button" type="button" aria-label="Notifications">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                        <path d="M10 21h4" />
                    </svg>
                    <span className="admin-notification-dot" aria-hidden="true" />
                </button>

                <div className="admin-profile" aria-label="Admin profile">
                    <span className="admin-avatar">AD</span>
                    <span className="admin-profile-copy">
                        <strong>Admin</strong>
                        <span>Administrator</span>
                    </span>
                </div>

                <button
                    className="admin-menu-button"
                    type="button"
                    aria-label="Toggle admin menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                </button>
            </div>
        </header>
    )
}