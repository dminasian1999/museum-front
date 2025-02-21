import {logoBrand} from "../utils/constants";

const Footer = () => {
    return (
        <footer className="footer-area">
            <div className="footer-widget">
                <div className="row px-5 footer-widget-wrapper pt-100 pb-70">
                    <div className="col-md-6 col-lg-4">
                        <div className="footer-widget-box about-us">
                            <a href="#" className="footer-logo">
                                <img src={logoBrand} alt=""/>
                            </a>
                            <p className="mb-3">
                                We are many variations of passages available but the majority have suffered
                                alteration
                                in some form by injected humour words believable.
                            </p>
                            <ul className="footer-contact">
                                <li><a href="tel:+972585011021"><i className="far fa-phone"></i>+972 - 585 - 011 -
                                    021</a>
                                </li>
                                <li><i className="far fa-map-marker-alt"></i>Armenian Patriarchate st. 68, Jlm,
                                    Israel
                                </li>
                                <li><a href="mailto:dev.davidmin@gmail.com"><i
                                    className="far fa-envelope"></i>dev.davidmin@gmail.com</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-2">
                        <div className="footer-widget-box list">
                            <h4 className="footer-widget-title">Quick Links</h4>
                            <ul className="footer-list">
                                <li><a href="/about"><i className="fas fa-caret-right"></i> About Us</a></li>
                                <li><a href="/faqs"><i className="fas fa-caret-right"></i> FAQ's</a></li>
                                <li><a href="/terms"><i className="fas fa-caret-right"></i> Terms Of Service</a></li>
                                <li><a href="/privacy"><i className="fas fa-caret-right"></i> Privacy policy</a></li>
                                <li><a href="/collections/Events And Exhibitions"><i
                                    className="fas fa-caret-right"></i> Our Events</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-3">
                        <div className="footer-widget-box list">
                            <h4 className="footer-widget-title">Opening Time</h4>
                            <div className="footer-newsletter">
                                <ul className="opening-hour">
                                    <li><i className="far fa-clock"></i> Open Day <span>Mon - Sat</span></li>
                                    <li><i className="far fa-clock"></i> Museum Open <span>10.00 AM</span></li>
                                    <li><i className="far fa-clock"></i> Exhibits Start <span>10.30 AM</span></li>
                                    <li><i className="far fa-clock"></i> Exhibits Close <span>04.30 PM</span></li>
                                    <li><i className="far fa-clock"></i> Museum Close <span>05.30 PM</span></li>
                                    <li><i className="far fa-clock"></i> Off Day <span>Sunday</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-3">
                        <div className="footer-widget-box list">
                            <h4 className="footer-widget-title">Newsletter</h4>
                            <div className="footer-newsletter">
                                <p>Subscribe Our Newsletter To Get Latest Update And News</p>
                                <div className="subscribe-form">
                                    <form action="#">
                                        <input type="email" className="form-control" placeholder="Your Email"/>
                                        <button className="theme-btn" type="submit">
                                            Subscribe Now <i className="far fa-paper-plane"></i>
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="copyright">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 align-self-center">
                            <p className="copyright-text">
                                &copy; Copyright <span id="date"></span>2025 Museum All Rights
                                Reserved.
                            </p>
                        </div>
                        <div className="col-md-6 align-self-center">
                            <ul className="footer-social">
                                <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                                <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                                <li><a href="#"><i className="fab fa-linkedin-in"></i></a></li>
                                <li><a href="#"><i className="fab fa-youtube"></i></a></li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>
        </footer>

    );
};

export default Footer;
