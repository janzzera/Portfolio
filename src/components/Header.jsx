import { useEffect, useState } from "react";

function Header() {
    const links = [
        { id: 'work', label: 'Projects' },
        { id: 'stack', label: 'Tools' },
        { id: 'contact', label: 'Contact' },
    ];
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState('work');
    const toggleMenu = () => setMenuOpen((open) => !open);
    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-20% 0px -70% 0px' }
        );
        document.querySelectorAll('.intro-section, .content-section').forEach((s) => obs.observe(s));
        return () => obs.disconnect();
    }, []);

    return (
        <header className={`top-nav ${scrolled ? 'scrolled' : ''}`} id="top-nav">
            <div className="nav-inner">
            <a href="#" className="nav-brand">
                <div className="avatar-mark" aria-hidden="true">JH</div>
                <div className="brand-text">
                <span className="brand-name">John Argie Hista</span>
                <span className="brand-tagline">Software Developer · Building Stuff That Works</span>
                </div>
            </a>

            <nav className="nav-links" aria-label="Page Sections">
                {
                links.map((l) => (
                    <a key={l.id} href={`#${l.id}`}
                        className={`mobile-nav-link ${active === l.id ? 'active' : ''}`}
                        onClick={closeMenu}>{l.label}</a>
                ))}
            </nav>

            <button className={`mobile-menu-toggle ${menuOpen ? 'open' : ''}`} id="mobile-menu-toggle" aria-label="Toggle navigation menu" 
                aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={toggleMenu}>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
            </button>
            </div>

            <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} id="mobile-menu" aria-hidden={!menuOpen}>
            <nav className="mobile-nav-links">
                <a href="#work" className="mobile-nav-link" data-section="work">Projects</a>
                <a href="#stack" className="mobile-nav-link" data-section="stack">Tools</a>
                <a href="#contact" className="mobile-nav-link" data-section="contact">Contact</a>
            </nav>
            </div>
        </header>
    );
}

export default Header