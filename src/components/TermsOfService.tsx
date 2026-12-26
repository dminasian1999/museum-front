import {Link} from "react-router-dom";

export default function TermsOfService() {
    return <article className="reading section">
        <h1>Terms of service</h1>
        <h2>Using this site</h2>
        <p>Our collections, articles and visitor information are provided for personal use. Please respect the copyright of the museum and other rights holders.</p>
        <h2>Sharing and attribution</h2>
        <p>You may share links to our pages. When quoting material, credit the original source, preserve its context and include a direct link. Please <Link to="/contact">contact the museum</Link> for permission to reproduce or adapt our materials.</p>
        <h2>Visitor information</h2>
        <p>Materials are provided as they are, without a guarantee of accuracy. Confirm opening hours and admission with the museum before travelling. This website does not process payments.</p>
    </article>;
}
