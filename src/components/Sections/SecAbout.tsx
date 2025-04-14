import {secAboutMuseum} from "../../utils/constants";
import {Link} from "react-router-dom";

const SecAbout = () => {
    return (
        <div className="about-area py-120">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6  d-flex align-items-center justify-content-center">
                        <div className="about-left m-3">
                            <img className="about-img-1" src={secAboutMuseum.pic} alt=""/>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about-right">
                            <div className="site-heading mb-3">
                                <span className="site-title-tagline">About Us</span>
                                <h3 className="site-title">
                                    The History of museum
                                </h3>
                            </div>
                            <p className="about-text">
                                The Helen and Edward Mardigian Armenian Museum in Jerusalem is located inside the old
                                city on the
                                Armenian Convent Street. When you enter Jaffa gate, follow the street that turns south
                                (right) and,
                                after about 5 minutes walk, you’ll find the museum on your left side opposite the
                                parking lot.
                                The Armenians
                                are believed
                                to have descended from Thracophrygian populations who settled in the region of Urartu
                                around the
                                13th century BCE.
                                became part of the Seleucid Kingdom.
                            </p>
                            <div className="about-list-wrapper">
                                <ul className="about-list list-unstyled">
                                    <li>
                                        Historical Transformation
                                    </li>
                                    <li>
                                        Ancient Armenian Heritage
                                    </li>
                                    <li>
                                        Origins & Diaspora
                                    </li>
                                </ul>
                            </div>
                            <Link to={`/about`} className="theme-btn m-4">Discover More <i
                                className="far fa-arrow-right mt-4"></i></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default SecAbout;
