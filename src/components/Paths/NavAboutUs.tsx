import {ArrowUpRight, Play} from "lucide-react";
import {Link} from "react-router-dom";
import {authorities, visit} from "../../utils/constants";
import entrance from "../../assets/web/entrance.webp";
import press from "../../assets/web/press.webp";

export default function NavAboutUs() {
    return <article className="wrap section story">
        <div className="split">
            <div>
                <p className="eyebrow">Our history</p>
                <h1>About the museum</h1>
                <p>The Helen and Edward Mardigian Armenian Museum tells the story of the Armenian people and their place in Jerusalem’s Old City.</p>
                <p>Over the course of a century and a half, this building served as a pilgrims’ hostel, a seminary and an orphanage. Today, visitors enter through a stone arch into the museum’s glass-roofed courtyard.</p>
                <Link className="action" to="/contact">Plan your visit <ArrowUpRight/></Link>
            </div>
            <img src={entrance} alt="The entrance arch framing the museum courtyard"/>
        </div>
        <div className="split">
            <img loading="lazy" src={press} alt="A printing press on display in the museum"/>
            <div>
                <h2>The Armenian Convent</h2>
                <p>Near St. James Cathedral, the Armenian Convent brings together a seminary, a library and a printing press. Since 1833, the press has published Armenian religious and liturgical books. It also prints the bimonthly magazine <em>Sion</em>.</p>
                <p>The Theological Seminary opened in 1843. The Gulbenkian Library, founded in 1929, holds rare books and Armenian texts among its 50,000 volumes.</p>
                <a className="text-link" href={visit.film}><Play/> Watch the museum film (60 MB)</a>
            </div>
        </div>
        <section className="reading">
            <h2>Armenian history</h2>
            <p>In Armenian tradition, the story of Hayastan begins with the legendary figure Hayk. The kingdom reached its greatest extent under Tigranes the Great, who ruled from 95 to 55 BCE. Under the Arsacid dynasty, Armenia adopted Christianity and developed its own alphabet.</p>
            <p>In the Middle Ages, Ani became a centre of Armenian art and culture. Later, an Armenian kingdom flourished in Cilicia until 1375. Centuries of conflict and migration took Armenian families far from their homeland.</p>
            <p>The massacres of 1894–1896 and the Armenian Genocide during the First World War devastated Armenian communities. Survivors found refuge in many countries, including here in Jerusalem.</p>
            <Link className="text-link" to="/collections">Explore the collections <ArrowUpRight/></Link>
        </section>
        <section>
            <h2>Museum team</h2>
            <div className="team">
                {authorities.map(({name, role, pic}) => <div key={name}>
                    <img loading="lazy" src={pic} alt=""/>
                    <div><strong>{name}</strong><br/>{role}</div>
                </div>)}
            </div>
        </section>
    </article>;
}
