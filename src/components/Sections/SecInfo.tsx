import React from 'react';
import InfoCard from "../InfoCard";
import {infoCards} from "../../utils/constants";

const SecInfo = () => {
    return (
        <section className="container py-5 text-center">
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
