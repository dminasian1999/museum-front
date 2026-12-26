import {Link} from "react-router-dom";
import {Search} from "lucide-react";
import {categories} from "../../utils/constants";
import {CategoryGrid} from "../Sections/SecCollection";

export default function NavCollections() {
    return (
        <section className="wrap section">
            <div className="section-title">
                <h1>Collections</h1>
                <Link className="text-link" to="/blog"><Search/> Search all items</Link>
            </div>
            <CategoryGrid items={categories.slice(1)}/>
            <p className="more">Looking for exhibitions? <Link to="/events">Browse events and exhibitions</Link></p>
        </section>
    );
}
