import {Link} from "react-router-dom";

export default function ErrorPage() {
    return <section className="wrap section">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>This link may be out of date. Try browsing the collections or return to the museum home page.</p>
        <Link className="action" to="/">Back to home</Link>
    </section>;
}
