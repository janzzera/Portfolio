
function Contact() {
    return (
        <section className="content-section contact-section" id="contact" aria-label="Contact and Social Links">
            <div className="contact-box">
                <div className="contact-header">
                <span className="section-badge">03 // SAY HI</span>
                <h2 className="contact-title">Wanna work together? Say hi 👋</h2>
                <p className="contact-subtext">
                    I'm looking for junior dev roles, freelance gigs, or just cool people to build things with. Don't be a stranger.
                </p>
                </div>

                <div className="contact-links-grid">
                <div className="contact-channel">
                    <span className="channel-label">Email</span>
                    <a href="mailto:johnhista1@gmail.com" className="channel-value email-link">johnhista1@gmail.com</a>
                </div>
                <div className="contact-channel">
                    <span className="channel-label">GitHub</span>
                    <a href="https://github.com/janzzera" target="_blank" rel="noopener noreferrer" className="channel-value">github.com/janzzera ↗</a>
                </div>
                <div className="contact-channel">
                    <span className="channel-label">LinkedIn</span>
                    <a href="https://www.linkedin.com/in/john-argie-hista-670975421/" target="_blank" rel="noopener noreferrer" className="channel-value">linkedin.com/in/john-argie-hista ↗</a>
                </div>
                </div>
            </div>

        </section>
    );
}

export default Contact
