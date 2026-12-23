export default function NotFound() {
    return (
        <div className="not-found-page">
            <div className="not-found-card "style={{ textAlign: "center", padding: "20px" }}>
                <h1>404</h1>
                <p>Oops! The page you're looking for doesn't exist.</p>
                <a href="/" className="btn btn-primary">Go Back Home</a>
            </div>
        </div>
    );
}
