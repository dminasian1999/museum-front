import {Link} from "react-router-dom";
import {ArrowRight, ArrowUpRight} from "lucide-react";
import {categories} from "../../utils/constants";

export function CategoryGrid({items}: {items: typeof categories}) {
    return <div className="category-grid">
        {items.map(({cat, pic}) =>
            <Link to={"/collections/" + encodeURIComponent(cat)} key={cat}>
                <div><img src={pic} loading="lazy" alt=""/></div>
                <span>{cat.replace(" And ", " and ")} <ArrowUpRight aria-hidden="true"/></span>
            </Link>
        )}
    </div>;
}

export default function SecCollection() {
    return (
        <section className="wrap section">
            <div className="section-title">
                <h2>Explore the collections</h2>
                <Link className="text-link" to="/collections">All collections <ArrowRight/></Link>
            </div>
            <CategoryGrid items={[categories[2], categories[3], categories[9]]}/>
        </section>
    );
}
