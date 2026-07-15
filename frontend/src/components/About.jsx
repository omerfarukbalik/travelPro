const About = () => {
    const authors = [
        'Nurgul Dincer',
        'Aysem Aksit',
        'Elif Yirtici',
        'Omer Faruk Balik',
    ];

    return (
        <div className="about-page">
            <section className="about-panel">
                <div className="about-header">
                    <span className="about-kicker">TravelPro4</span>
                    <h1>About Project</h1>
                    <p>
                        A travel management application for managing busses, passengers, and bookings.
                    </p>
                </div>

                <div className="about-grid">
                    <div className="about-section">
                        <h2>Team</h2>
                        <div className="author-list">
                            {authors.map((author) => (
                                <div className="author-item" key={author}>
                                    <span className="author-avatar">{author.charAt(0)}</span>
                                    <span>{author}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="about-section about-meta">
                        <h2>Details</h2>
                        <dl>
                            <div>
                                <dt>Frontend</dt>
                                <dd>React + Vite</dd>
                            </div>
                            <div>
                                <dt>Backend</dt>
                                <dd>Spring Boot</dd>
                            </div>
                            <div>
                                <dt>Date</dt>
                                <dd>12 Mayis</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>
        </div>
    )
}
export default About
