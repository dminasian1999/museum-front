import React from 'react';
import {defaultPic} from "../utils/constants";
import MuzMap from "./MuzMap";

const Carousel = () => {
    return (
        <div id="carouselExampleAutoplaying" className="carousel slide carousel-fade" data-bs-ride="carousel">
            <div className="carousel-inner d-flex" style={{height: "500px"}}>
                <div className="carousel-item active h-100">
                    <img
                        src={defaultPic}
                        className="w-100 h-100 object-fit-cover"
                        alt="General view of museum"
                    />
                    <div className="carousel-caption bg-dark bg-opacity-50 rounded p-3">
                        <h1 className="text-light fw-bold">Welcome to Our Museum</h1>
                        <button className="btn btn-danger text-light fw-bold text-uppercase">
                            View Details
                        </button>
                    </div>
                </div>
                <div className="carousel-item object-fit-contain  w-100">
                    <MuzMap/>
                </div>
            </div>
            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="prev"
            >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="next"
            >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

export default Carousel;
