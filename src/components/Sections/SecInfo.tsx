import React from 'react';
import InfoCard from "../InfoCard";
import {infoCards} from "../../utils/constants";

const SecInfo = () => {
    return (
        <section className="container py-5 text-center">
            <div className="row">
                {infoCards.map((item) => (
                    <div className="col-sm-6 col-md-4 mb-4" key={item.title}>
                        <InfoCard item={item}/>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SecInfo;
