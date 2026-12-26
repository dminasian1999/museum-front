import {ArrowUpRight, Clock3, MapPin, View} from "lucide-react";
import {Link} from "react-router-dom";
import {visit} from "../../utils/constants";

export default function SecFeature() {
    return <div className="visit-band">
        <nav className="wrap visit-inner" aria-label="Visit the museum">
            <Link to="/contact">
                <Clock3/>
                <span><strong>Opening hours</strong>{visit.hours}</span>
                <ArrowUpRight/>
            </Link>
            <a href={visit.directions}>
                <MapPin/>
                <span><strong>Find us</strong>Armenian Quarter, Old City, Jerusalem</span>
                <ArrowUpRight/>
            </a>
            <Link to="/#tour">
                <View/>
                <span><strong>Virtual tour</strong>Explore the museum in 360°</span>
                <ArrowUpRight/>
            </Link>
        </nav>
    </div>;
}
