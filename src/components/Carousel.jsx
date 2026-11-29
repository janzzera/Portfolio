import { useState } from 'react';

function Carousel({images, name}) {
    const [i, setI] = useState(0);
    const prev = () => setI(i > 0 ? i - 1 : images.length - 1);
    const next = () => setI(i < images.length - 1 ? i + 1 : 0);

    return (
        <div className="screenshot-carousel" data-carousel>
            <div className="carousel-label">Screenshots</div>
            <div className="carousel-viewport">
                <div className="carousel-track">
                    {
                    images.map((src, idx) => (
                        <div key={src} className={`carousel-slide ${idx === i ? 'active' : ''}`}>
                            <img src={src} alt={`${name} screenshot ${idx + 1}`} loading="lazy" />
                        </div>
                    ))}
                </div>
            </div>
            <div className="carousel-controls">
                <button className="carousel-btn carousel-prev" onClick={prev} aria-label="Previous screenshot">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <div className="carousel-dots">
                    {images.map((_, idx) => (
                        <button key={idx} className={`carousel-dot ${idx === i ? 'active' : ''}`}
                        onClick={() => setI(idx)} aria-label={`Go to screenshot ${idx + 1}`} />
                    ))}
                </div>
                <button className="carousel-btn carousel-next" onClick={next} aria-label="Next screenshot">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
            </div>
        </div>
    );
}

export default Carousel