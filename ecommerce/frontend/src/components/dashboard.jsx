import { useEffect, useState } from "react"
import "./style.css"

export const Dashboard = () => {

    const [orderdata, setorderdata] = useState([])
    const [torder, settorder] = useState(0)


    const [user, setuser] = useState(0)


    const [tprofit, settprofit] = useState(0)



    const totalorder = async () => {
        const result = await fetch(`${API_URL}/api/orderlist`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {
                setorderdata(res.data)
                settorder(res.data.length)
                settprofit(res.data.reduce((sum, item) => sum + Number(item.Total), 0))


            }
        }
    }

    const totaluser = async () => {
        const result = await fetch(`${API_URL}/api/totaluser`, {
            method: "get"
        })
        if (result) {
            const res = await result.json()
            if (res.statuscode === 1) {

                setuser(res.data.length)

            }
        }
    }

    useEffect(() => { totalorder(), totaluser() }, [])

    const average = Number(tprofit) / Number(torder);
   










    return (

        <main className="dashboard-page">
            <section className="dashboard-heading">
                <div>
                    <p className="dashboard-eyebrow">OVERVIEW</p>
                    <h1>Dashboard</h1>
                    <p className="dashboard-subtitle">Here&apos;s what&apos;s happening with your store.</p>
                </div>
                <span className="dashboard-period">Last 30 days</span>
            </section>

            <section className="dashboard-stats" aria-label="Store overview">
                <article className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <span className="dashboard-stat-label">Total sales</span>
                        <span className="dashboard-stat-icon sales-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M12 2v20m5-15.5C17 4.6 14.8 3 12 3S7 4.6 7 6.5 9.2 10 12 10s5 1.6 5 3.5S14.8 17 12 17s-5-1.6-5-3.5" /></svg>
                        </span>
                    </div>
                    <strong className="dashboard-stat-value">${tprofit}</strong>
                    <span className="dashboard-stat-note"><b>+12.8%</b> from last month</span>
                </article>

                <article className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <span className="dashboard-stat-label">Total orders</span>
                        <span className="dashboard-stat-icon orders-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M4 5h16l-1.5 15h-13L4 5Z" /><path d="M9 9V7a3 3 0 0 1 6 0v2" /></svg>
                        </span>
                    </div>
                    <strong className="dashboard-stat-value">{torder}</strong>
                    <span className="dashboard-stat-note"><b>+8.2%</b> from last month</span>
                </article>

                <article className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <span className="dashboard-stat-label">Total users</span>
                        <span className="dashboard-stat-icon users-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        </span>
                    </div>
                    <strong className="dashboard-stat-value">{user}</strong>
                    <span className="dashboard-stat-note"><b>+5.4%</b> from last month</span>
                </article>

                <article className="dashboard-stat-card">
                    <div className="dashboard-stat-top">
                        <span className="dashboard-stat-label">Average order value</span>
                        <span className="dashboard-stat-icon average-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M3 17 9 11l4 4 8-8" /><path d="M15 7h6v6" /></svg>
                        </span>
                    </div>
                    <strong className="dashboard-stat-value">${average}</strong>
                    <span className="dashboard-stat-note"><b>+3.1%</b> from last month</span>
                </article>
            </section>

            <section className="dashboard-orders" aria-labelledby="dashboard-orders-title">
                <div className="dashboard-orders-heading">
                    <div>
                        <h2 id="dashboard-orders-title">Recent orders</h2>
                        <p>A quick look at your latest customer orders.</p>
                    </div>
                    <span className="dashboard-order-count">{orderdata.length} orders</span>
                </div>

                <div className="dashboard-table-wrap">
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th scope="col">Order</th>
                                <th scope="col">Customer</th>
                                <th scope="col">Date</th>
                                <th scope="col">Items</th>
                                <th scope="col">Total</th>
                                <th scope="col">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                orderdata.map((a, index) =>
                                    <tr key={index}>
                                        <td><span className="dashboard-order-id">#AU-2048</span></td>
                                        <td><span className="dashboard-customer">{a.Firstname}</span><span className="dashboard-email">{a.Email}</span></td>
                                        <td>{a.Date}</td>
                                        <td>{a.Order.length} items</td>
                                        <td className="dashboard-order-total">${a.Total}</td>
                                        <td><span className="dashboard-status status-paid">{a.Payment}</span></td>
                                    </tr>
                                )
                            }

                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    )
}
import { API_URL } from "../config"