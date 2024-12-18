import React from "react";
import {categories, secAboutMuseum} from "../../utils/constants";

const SecAboutMuseum = () => {
    return (
        <section className="container py-5 text-center" style={{
            backgroundImage: "url('/images/about-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center"
        }}>
            <div className="row align-items-center">
                <div className="col-md-6">

                    {/*<div className={'w-50 mx-auto'}>*/}
                        <img
                            className="w-75    rounded mb-4"
                            src={secAboutMuseum.pic}
                            alt="Museum Overview"
                        />
                    {/*</div>*/}
                </div>
                <div className="col-md-6 text-center">
                    <h2 className="text-danger">About the Museum</h2>
                    <p className="text-muted">Discover the history, heritage, and stories behind our exhibits.</p>
                    <ul className="list-unstyled d-flex flex-wrap justify-content-center mt-4">
                        {categories.map((c) => (
                            <li key={c.cat} className="px-3 text-dark fw-light">
                                {c.cat}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default SecAboutMuseum;
