import {useState} from "react";
import {ArrowUpRight, View} from "lucide-react";
import {visit} from "../utils/constants";
import atrium from "../assets/web/atrium.webp";

export default function MuzMap() {
    const [started, setStarted] = useState(false);
    return <section id="tour" tabIndex={-1} className="tour">
        <div className="wrap section">
            {started ? <>
                <div className="section-title">
                    <h2>Virtual tour</h2>
                    <a className="text-link" href={visit.tour}>Open on Matterport <ArrowUpRight/></a>
                </div>
                <iframe title="Interactive tour of the Armenian Museum" allowFullScreen src={visit.tour}/>
            </> : <div className="split">
                <img loading="lazy" src={atrium} alt="The stone courtyard and glass roof of the museum"/>
                <div>
                    <p className="eyebrow">Virtual tour</p>
                    <h2>Inside the museum</h2>
                    <p>Walk through the courtyard and galleries from home. The interactive tour opens here using Matterport.</p>
                    <button className="action" onClick={() => setStarted(true)}><View/> Start 360° tour</button>
                </div>
            </div>}
        </div>
    </section>;
}
