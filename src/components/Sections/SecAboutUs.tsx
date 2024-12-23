import React from "react";
import {useNavigate} from "react-router-dom";
import {Button, Typography} from "@mui/material";
import {secAboutUs} from "../../utils/constants";

const SecAboutUs = () => {
    const navigate = useNavigate();

    return (
        <section
            className="container overflow-hidden mt-5 p-5 d-flex flex-column flex-lg-row align-items-center"
            style={{ minHeight: "500px" }}
        >
            <div className="order-lg-2 w-100 w-lg-50 zoomable ms-lg-3 mb-4 mb-lg-0">
                <img
                    className="w-100 rounded"
                    src={secAboutUs.pic}
                    alt="About Us"
                />
            </div>
            <div className="order-lg-1 w-100 w-lg-50">
                <label className="text-uppercase fw-bold">About Us</label>
                <h1 className="title text-start text-danger-emphasis">
                    {secAboutUs.title}
                </h1>
                <hr />
                <Typography variant="h5" className="fw-lighter py-3 overflow-hidden text-break">
                    {secAboutUs.text}
                </Typography>
                <Button
                    variant="contained"
                    color="error"
                    className="text-uppercase"
                    onClick={() => navigate(`/contact`)}
                >
                    Our Venue
                </Button>
            </div>
        </section>
    );
};

export default SecAboutUs;
