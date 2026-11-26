
function Toast() {
    return (
        <div id="toast" className="toast-notification" role="status" aria-live="polite" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            <span>Email copied to clipboard: <strong>johnhista1@gmail.com</strong></span>
        </div>
    );
}

export default Toast