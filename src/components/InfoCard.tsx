import React from 'react';
import {InfoCardT} from '../utils/types';
import {Link} from "react-router-dom";
const location = require("../icons/location.png");
interface Props {
    item: InfoCardT;
}

const InfoCard = ({item}: Props) => {
    return (
        <div className="border-0 d-flex flex-column justify-content-center align-items-center my-2">
            <Link to={`/${item.btn.route}`} className={"shadow-lg rounded-circle w-50"}>
                <img src={item.logo}
                     alt={item.title}
                     className="img-fluid"
                     // style={{maxWidth: "150px", maxHeight: "150px", objectFit: "cover"}}
                />
            </Link>
            <h5 className="card-title fw-bold py-2">{item.title}</h5>
            <p className="card-text text-muted">{item.subtitle}</p>
        </div>
    );
};

export default InfoCard;
