import {useState, type FormEvent} from "react";
import {ArrowUpRight, Mail, MapPin, Phone} from "lucide-react";
import {Link} from "react-router-dom";
import {visit} from "../../utils/constants";

export function draftLink(subject: string, message: string) {
    return "mailto:" + visit.email + "?subject=" + encodeURIComponent(subject.trim())
        + "&body=" + encodeURIComponent(message.trim());
}

function ContactForm() {
    const [status, setStatus] = useState("");
    function compose(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const subject = String(data.get("subject")).trim();
        const message = String(data.get("message")).trim();
        if (!subject || !message) {
            setStatus("Enter both a subject and a message.");
            return;
        }
        setStatus("Send the draft in your email app. If it didn’t open, copy your message and email " + visit.email + ".");
        window.location.href = draftLink(subject, message);
    }
    return <form className="draft" onSubmit={compose} onChange={() => setStatus("")}>
        <h2>Contact the museum</h2>
        <p>Write your question here, then send it from your email app.</p>
        <label>Subject<input required name="subject" maxLength={100}/></label>
        <label>Message<textarea required rows={5} name="message" maxLength={1000}/></label>
        <button className="action" type="submit">Open email draft <ArrowUpRight/></button>
        <p role="status">{status}</p>
    </form>;
}

export default function NavContactUs() {
    return <section className="wrap section">
        <h1>Plan your visit</h1>
        <div className="split contact">
            <div>
                <h2>Opening hours</h2>
                <p>{visit.hours}<br/>Closed Sundays. Please check ahead for holiday hours.</p>
                <h2>Getting here</h2>
                <p>{visit.address}</p>
                <p>From Jaffa Gate, turn right and walk south for about five minutes. The museum is on your left, opposite the parking lot.</p>
                <ul>
                    <li><MapPin/><a href={visit.directions}>Get directions on Google Maps</a></li>
                    <li><Phone/><a href={"tel:" + visit.phone.replace(/[^+\d]/g, "")}>{visit.phone}</a></li>
                    <li><Mail/><a href={"mailto:" + visit.email}>{visit.email}</a></li>
                </ul>
                <Link to="/faqs">Frequently asked questions</Link>
            </div>
            <ContactForm/>
        </div>
        <iframe className="location" title="Museum location in the Armenian Quarter" loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=35.2248%2C31.771%2C35.2333%2C31.776&layer=mapnik&marker=31.773479%2C35.229051"/>
    </section>;
}
