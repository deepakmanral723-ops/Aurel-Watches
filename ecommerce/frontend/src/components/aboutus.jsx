import "./style.css"

export const Aboutus = () => {
    return (
        <main className="about-page">
            <section className="about-hero" aria-labelledby="about-title">
                <div className="about-hero-copy">
                    <p className="about-eyebrow">Our story</p>
                    <h1 id="about-title">Time is personal.<br /><em>Make it meaningful.</em></h1>
                    <p>
                        AUREL began with a simple belief: a watch should be more than an accessory.
                        It should mark the moments, people and milestones that make life yours.
                    </p>
                    <a className="about-text-link" href="/home">
                        Explore the collection <span aria-hidden="true">↗</span>
                    </a>
                </div>

                <div className="about-hero-image">
                    <img
                        src="/uploads/1792122457080-pexels-ferarcosn-190819.jpg"
                        alt="Classic AUREL wrist watch"
                    />
                </div>
            </section>

            <section className="about-manifesto" aria-label="Our philosophy">
                <p className="about-eyebrow">Made with intention</p>
                <div className="about-manifesto-grid">
                    <h2>Designed for the<br />way you live.</h2>
                    <div>
                        <p>
                            We curate watches that balance quiet design with everyday function.
                            Every detail matters—from the finish of the case to the feel of the strap.
                        </p>
                        <p>
                            Our collection is selected for people who value lasting quality,
                            considered craftsmanship and a style that never needs to shout.
                        </p>
                    </div>
                </div>
            </section>

            <section className="about-story" aria-label="About AUREL">
                <div className="about-story-image">
                    <img
                        src="/uploads/1792122810862-pexels-kovalskiolga-20022436.jpg"
                        alt="AUREL watch details and craftsmanship"
                        loading="lazy"
                    />
                </div>
                <div className="about-story-copy">
                    <p className="about-eyebrow">The AUREL promise</p>
                    <h2>Good design.<br /><em>Honest value.</em></h2>
                    <p>
                        We bring together trusted brands and timeless silhouettes, offering a
                        considered collection without the unnecessary noise.
                    </p>

                    <div className="about-values">
                        <div>
                            <span>01</span>
                            <h3>Curated, not crowded</h3>
                            <p>Only watches we would choose for ourselves.</p>
                        </div>
                        <div>
                            <span>02</span>
                            <h3>Quality that lasts</h3>
                            <p>Thoughtful materials made for years of everyday wear.</p>
                        </div>
                        <div>
                            <span>03</span>
                            <h3>Care at every step</h3>
                            <p>Personal service before, during and after your purchase.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-numbers" aria-label="AUREL in numbers">
                <div><strong>25+</strong><span>Curated brands</span></div>
                <div><strong>120k</strong><span>Watches delivered</span></div>
                <div><strong>18</strong><span>Countries served</span></div>
                <div><strong>4.9</strong><span>Average customer rating</span></div>
            </section>
        </main>
    )
}