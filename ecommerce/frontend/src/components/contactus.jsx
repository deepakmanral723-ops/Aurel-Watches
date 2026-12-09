import "./style.css"

export const Contactus = () => {
    return (
        <div className="contact-page">
         

            <main className="contact-main">
                <section className="contact-intro" aria-labelledby="contact-title">
                    <p className="contact-eyebrow">Client care</p>
                    <h1 id="contact-title">Let’s talk about<br />your next watch.</h1>
                    <p className="contact-description">
                        Whether you need help choosing a timepiece or want to know more about an order, our team is here to help.
                    </p>

                    <div className="contact-details">
                        <a href="" className="contact-detail">
                            <span className="contact-detail-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                    <path d="M4 6h16v12H4z" />
                                    <path d="m4 7 8 6 8-6" />
                                </svg>
                            </span>
                            <span>
                                <small>Email us</small>
                                <strong>care@aurel.com</strong>
                            </span>
                        </a>

                        <a href="" className="contact-detail">
                            <span className="contact-detail-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                    <path d="M7.2 3.5 10 7.8 7.7 10a15.2 15.2 0 0 0 6.3 6.3l2.2-2.3 4.3 2.8-.7 3.2c-.2.9-1 1.5-2 1.4C10.3 20.7 3.3 13.7 2.6 6.2c-.1-1 .5-1.8 1.4-2z" />
                                </svg>
                            </span>
                            <span>
                                <small>Call us</small>
                                <strong>+91 800 456 7890</strong>
                            </span>
                        </a>

                        <div className="contact-detail">
                            <span className="contact-detail-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 7v5l3 2" />
                                </svg>
                            </span>
                            <span>
                                <small>Opening hours</small>
                                <strong>Mon–Sat, 10am–7pm</strong>
                            </span>
                        </div>
                    </div>
                </section>

                <section className="contact-form-card" aria-labelledby="form-title">
                    <p className="contact-form-label">Send a message</p>
                    <h2 id="form-title">How can we help?</h2>

                    <form className="contact-form">
                        <div className="contact-form-row">
                            <label>
                                First name
                                <input type="text" name="firstName" placeholder="Your first name" />
                            </label>
                            <label>
                                Last name
                                <input type="text" name="lastName" placeholder="Your last name" />
                            </label>
                        </div>

                        <label>
                            Email address
                            <input type="email" name="email" placeholder="you@example.com" />
                        </label>

                        <label>
                            What is this regarding?
                            <select name="subject" defaultValue="">
                                <option value="" disabled>Select a topic</option>
                                <option value="order">Order support</option>
                                <option value="product">Product enquiry</option>
                                <option value="delivery">Delivery</option>
                                <option value="returns">Returns &amp; exchanges</option>
                            </select>
                        </label>

                        <label>
                            Message
                            <textarea name="message" rows="5" placeholder="Tell us how we can help"></textarea>
                        </label>

                        <button type="button" className="contact-submit">
                            Send message <span aria-hidden="true">↗</span>
                        </button>
                    </form>
                </section>
            </main>
        </div>
    )
}