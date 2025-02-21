import {secAboutMuseum} from "../../utils/constants";
import {Link} from "react-router-dom";

const SecAbout = () => {
    return (
        <div className="about-area py-120">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6  d-flex align-items-center justify-content-center">
                        <div className="about-left m-3">
                            {/*<div className="about-img">*/}


                            <img className="about-img-1" src={secAboutMuseum.pic} alt=""/>
                            {/*<img className="about-img-2" src={secAboutMuseum.pic} alt=""/>*/}
                            {/*</div>*/}
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about-right">
                            <div className="site-heading mb-3">
                                <span className="site-title-tagline">About Us</span>
                                <h3 className="site-title">
                                    The World's Leading Museum of Histrory
                                </h3>
                            </div>
                            <p className="about-text">
                                There are many variations of passages of Lorem Ipsum available, but the majority have
                                suffered alteration in some form, by injected humour, or randomised words which don't
                                look even slightly believable.
                            </p>
                            <div className="about-list-wrapper">
                                <ul className="about-list list-unstyled">
                                    <li>
                                        At vero eos et accusamus et iusto odio
                                    </li>
                                    <li>
                                        Established fact that a reader will be distracted
                                    </li>
                                    <li>
                                        Sed ut perspiciatis unde omnis iste natus sit
                                    </li>
                                </ul>
                            </div>
                            <Link to={`/about`} className="theme-btn mt-4">Discover More <i
                                className="far fa-arrow-right"></i></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default SecAbout;
