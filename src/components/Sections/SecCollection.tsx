import {Link} from "react-router-dom";
import {categories} from "../../utils/constants";

const SecCollection = () => {

    return (
        <div className="about-area py-120">
            <div className="container">
                <div className="row">

                    <div className="col-lg-6">
                        <div className="about-right me-5">
                            <div className="site-heading mb-3">
                                <span className="site-title-tagline">Collections</span>
                                <h3 className="site-title">
                                    Explore The Collectionsy
                                </h3>
                            </div>
                            <p className="about-text">
                                Discover a diverse range of artifacts and treasures that reflect the rich cultural,
                                artistic, and historical heritage of the Armenian people. Each item tells a unique story
                                and offers insight into centuries of craftsmanship, faith, and daily life.
                            </p>
                            <div className="about-list-wrapper">
                                <ul className="about-list list-unstyled d-flex flex-wrap">
                                    {categories.map((c) => (
                                        <li className={'ms-3'}>
                                            {c.cat}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Link to={`/collections`} className="theme-btn m-4">Discover More <i
                                className="far fa-arrow-right m-4"></i></Link>
                        </div>
                    </div>
                    <div className="col-lg-6 p-5 d-flex align-items-center justify-content-center">
                        <div className="about-left m-3">
                            <div className="about-img">


                                <img className="about-img-1 h-100 rounded" src={categories[0].pic} alt=""/>
                                <img className="about-img-2 h-100 rounded" src={categories[1].pic} alt=""/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecCollection;
