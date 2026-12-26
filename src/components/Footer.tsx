import {Link} from "react-router-dom";
import {ArrowUp, ArrowUpRight} from "lucide-react";
import {visit} from "../utils/constants";

export default function Footer() {
    return <footer className="site-footer">
        <div className="wrap">
            <div className="footer-columns">
                <div className="footer-title">
                    <Link to="/">Helen &amp; Edward Mardigian<br/>Armenian Museum</Link>
                    <span>Jerusalem</span>
                </div>
                <div>
                    <h2>Visit</h2>
                    <a href={visit.directions}>{visit.address}&nbsp;<ArrowUpRight size={16}/></a>
                    <p>{visit.hours}</p>
                    <Link to="/contact">Plan your visit</Link>
                </div>
                <div>
                    <h2>Get in touch</h2>
                    <a href={"mailto:" + visit.email}>{visit.email}</a>
                    <a href={"tel:" + visit.phone.replace(/[^+\d]/g, "")}>{visit.phone}</a>
                    <Link to="/faqs">Visitor questions</Link>
                </div>
                <nav aria-label="Footer">
                    <h2>Explore</h2>
                    <Link to="/about">Our history</Link>
                    <Link to="/events">Events and exhibitions</Link>
                    <Link to="/#tour">Virtual tour</Link>
                </nav>
            </div>
            <div className="legal">
                <span>© {new Date().getFullYear()} Mardigian Armenian Museum</span>
                <Link to="/privacy">Privacy policy</Link>
                <Link to="/terms">Terms of service</Link>
                <a href="#top">Back to top <ArrowUp size={16}/></a>
            </div>
        </div>
    </footer>;
}
