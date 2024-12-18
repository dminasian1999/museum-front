import React from 'react';
import InfoCard from "../InfoCard";
import {infoCards} from "../../utils/constants";

const SecInfo = () => {
    return (
        <section className="container py-5 text-center">
            {/* Section Heading */}
            <h2 className="mb-4 fw-bold">Museum Information</h2>
            <p className="text-muted mb-5">
                Explore our collection, learn more about our exhibits, and stay updated with the latest events.
            </p>

             Cards Grid
            <div className="row">
                {infoCards.map((item) => (
                    <div
                        key={item.title}
                        className="col-md-4  col-sm-4"
                        // className="col-md-4  col-sm-4"
                    ><InfoCard item={item}/>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SecInfo;
