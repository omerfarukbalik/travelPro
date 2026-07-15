import Button from "react-bootstrap/Button";

const Pdf = () => {
    const reports = [
        {
            key: 'passenger',
            title: 'Passengers',
            description: 'Passenger list with contact information.',
            button: 'Download PDF',
        },
        {
            key: 'bus',
            title: 'Busses',
            description: 'Bus agencies, origins and destinations.',
            button: 'Download PDF',
        },
        {
            key: 'travel',
            title: 'Bookings',
            description: 'Travel bookings with passenger, bus, date and seat.',
            button: 'Download PDF',
        },
    ];

    const handleDownload = (reportType) => {
        if (reportType === 'passenger') {
            window.open(`${import.meta.env.VITE_APP_API_URL ?? '/api'}/passenger/pdf`, "_blank");
        } else if (reportType === 'bus') {
            window.open(`${import.meta.env.VITE_APP_API_URL ?? '/api'}/bus/pdf`, "_blank");
        } else if (reportType === 'travel') {
            window.open(`${import.meta.env.VITE_APP_API_URL ?? '/api'}/travel/pdf`, "_blank");
        } else {
            alert(reportType + " is not ready yet! please check other report.");
        }
    };

    return (
        <div className="about-page">
            <section className="about-panel pdf-panel">
                <div className="about-header">
                    <h1>PDF Reports</h1>
                    <p>
                        Download passenger, bus, and booking reports in PDF format.
                    </p>
                </div>

                <div className="pdf-content">
                    <div className="about-section">
                        <h2>Available Reports</h2>
                        <div className="pdf-report-list">
                        {reports.map((report) => (
                            <div className="pdf-report-item" key={report.key}>
                                <div className="pdf-report-main">
                                    <span className="author-avatar">{report.title.charAt(0)}</span>
                                    <div>
                                        <h3>{report.title}</h3>
                                        <p>{report.description}</p>
                                    </div>
                                </div>
                                <div className="pdf-report-action">
                                    <Button
                                        className="pdf-report-button"
                                        onClick={() => handleDownload(report.key)}
                                    >
                                        {report.button}
                                    </Button>
                                </div>
                            </div>
                        ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Pdf;
