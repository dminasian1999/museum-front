import React from 'react';
import HeaderEntry from "./HeaderEntry";

const Faqs = () => {
    return (
        <div>
            <HeaderEntry/>
            <div className="faq-area py-120">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="faq-right">
                                <div className="site-heading mb-3">
                                    <span className="site-title-tagline">Faq's</span>
                                    <h2 className="site-title my-3">General frequently asked questions</h2>
                                </div>
                                <p className="about-text">There are many variations of passages of Lorem Ipsum
                                    available,
                                    but the majority have suffered alteration in some form, by injected humour, or
                                    randomised words which don't look even.</p>
                                <a href="#" className="theme-btn mt-5">Ask Your Question <i
                                    className="far fa-arrow-right"></i></a>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="accordion" id="accordionExample">
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingOne">
                                        <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                                data-bs-target="#collapseOne" aria-expanded="true"
                                                aria-controls="collapseOne">
                                            <span><i className="far fa-question"></i></span> How To Buy Ticket In Online
                                            ?
                                        </button>
                                    </h2>
                                    <div id="collapseOne" className="accordion-collapse collapse show"
                                         aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            We denounce with righteous indignation and dislike men who
                                            are so beguiled and demoralized by the charms of pleasure of the moment, so
                                            blinded by desire.
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingTwo">
                                        <button className="accordion-button collapsed" type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseTwo" aria-expanded="false"
                                                aria-controls="collapseTwo">
                                            <span><i className="far fa-question"></i></span> How Can I Become A Member
                                            ?
                                        </button>
                                    </h2>
                                    <div id="collapseTwo" className="accordion-collapse collapse"
                                         aria-labelledby="headingTwo"
                                         data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            We denounce with righteous indignation and dislike men who
                                            are so beguiled and demoralized by the charms of pleasure of the moment, so
                                            blinded by desire.
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingThree">
                                        <button className="accordion-button collapsed" type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseThree" aria-expanded="false"
                                                aria-controls="collapseThree">
                                            <span><i className="far fa-question"></i></span> What Payment Gateway You
                                            Support ?
                                        </button>
                                    </h2>
                                    <div id="collapseThree" className="accordion-collapse collapse"
                                         aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            We denounce with righteous indignation and dislike men who
                                            are so beguiled and demoralized by the charms of pleasure of the moment, so
                                            blinded by desire.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Faqs;
