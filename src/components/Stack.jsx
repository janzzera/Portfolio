import { stack } from '../data/stack';

function Stack() {
    return (
        <section className="content-section" id="stack" aria-label="Technical Skills and Stack">
            <div className="section-header">
                <span className="section-badge">02 // TOOLKIT</span>
                <h2 className="section-title">My Go-To Tools</h2>
                <p className="section-desc">The stuff I actually reach for every day. No hype, just what works for me.</p>
            </div>

            <div className="stack-grid">
                <div className="stack-card">
                <h3 className="stack-category">Languages</h3>
                <ul className="stack-items">
                    {
                        stack.languages.map((language) => 
                            <li key={language.name}><strong>{language.name}</strong>: {language.description}</li>
                        )
                    }
                </ul>
                </div>

                <div className="stack-card">
                <h3 className="stack-category">Frameworks &amp; Libraries</h3>
                <ul className="stack-items">
                    {
                        stack.frameworksLibraries.map((item) => 
                            <li key={item.name}><strong>{item.name}</strong>: {item.description}</li>
                        )
                    }
                </ul>
                </div>

                <div className="stack-card">
                <h3 className="stack-category">Data &amp; Tooling</h3>
                <ul className="stack-items">
                    {
                        stack.dataTooling.map((tool) => 
                            <li key={tool.name}><strong>{tool.name}</strong>: {tool.description}</li>
                        )
                    }
                </ul>
                </div>
            </div>
        </section>
    );
}

export default Stack