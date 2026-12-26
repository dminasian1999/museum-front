import {Link} from "react-router-dom";
import {visit} from "../utils/constants";

export default function Faqs() {
    return <section className="reading section">
        <h1>Visitor questions</h1>
        <details>
            <summary>Where is the museum?</summary>
            <p>{visit.address}. It’s about a five-minute walk from Jaffa Gate. <Link to="/contact">Get directions</Link></p>
        </details>
        <details>
            <summary>When can I visit?</summary>
            <p>{visit.hours}. The museum is closed on Sundays. <Link to="/contact">Contact the museum</Link> to confirm holiday hours, admission or group visits.</p>
        </details>
        <details>
            <summary>Can I explore the galleries online?</summary>
            <p>Yes. <Link to="/#tour">Start the 360° tour</Link> or <Link to="/collections">browse by collection</Link>. Both are open to everyone.</p>
        </details>
        <details>
            <summary>What can I do with an account?</summary>
            <p><Link to="/register">Create an account</Link> or <Link to="/login">sign in</Link> to comment on collection items. A page refresh signs you out.</p>
        </details>
        <p className="more">Another question? <a href={"mailto:" + visit.email}>Email the museum</a></p>
    </section>;
}
