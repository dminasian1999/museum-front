import {useState} from "react";
import {ArrowLeft, ArrowRight, ArrowUpRight} from "lucide-react";
import {Link} from "react-router-dom";
import courtyardSmall from "../../assets/web/courtyard-sm.webp";
import manuscript from "../../assets/web/manuscript.webp";
import manuscriptSmall from "../../assets/web/manuscript-sm.webp";
import mosaic from "../../assets/web/mosaic.webp";
import mosaicSmall from "../../assets/web/mosaic-sm.webp";

const scenes = [
    {image: "/courtyard.webp", small: courtyardSmall, alt: "Sunlight across the arches of the museum courtyard"},
    {image: manuscript, small: manuscriptSmall, alt: "An illuminated manuscript open in a museum display case"},
    {image: mosaic, small: mosaicSmall, alt: "A pair of birds among vines in a mosaic"},
];

export default function SecSlider() {
    const [index, setIndex] = useState(0);
    const scene = scenes[index];
    const move = (step: number) => setIndex(current => (current + step + scenes.length) % scenes.length);

    return (
        <section className="hero" aria-labelledby="museum-title">
            <picture key={scene.image}>
                <source media="(max-width: 700px)" srcSet={scene.small}/>
                <img src={scene.image} alt={scene.alt}/>
            </picture>
            <div className="wrap hero-inside">
                <div>
                    <p className="eyebrow">Helen &amp; Edward Mardigian</p>
                    <h1 id="museum-title">Armenian Museum <em>in Jerusalem</em></h1>
                    <div className="actions">
                        <Link className="action" to="/contact">Plan your visit <ArrowUpRight/></Link>
                        <Link className="action outline" to="/collections">Explore collections <ArrowRight/></Link>
                    </div>
                </div>
                <div className="hero-controls" role="group" aria-label="Museum photographs">
                    <span className="visually-hidden" aria-live="polite">{scene.alt}</span>
                    <span className="counter" aria-hidden="true">0{index + 1}
                        <span className="track"><span style={{width: (index + 1) / scenes.length * 100 + "%"}}/></span>
                        0{scenes.length}
                    </span>
                    <button type="button" className="icon-button" onClick={() => move(-1)} aria-label="Previous photograph"><ArrowLeft/></button>
                    <button type="button" className="icon-button" onClick={() => move(1)} aria-label="Next photograph"><ArrowRight/></button>
                </div>
            </div>
        </section>
    );
}
