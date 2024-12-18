import React, { useState } from "react";
import { contactInfo, infoLinks, supportLinks } from "../utils/constants";

import { Button, TextField } from "@mui/material";

const Footer = () => {
    const [isInfoOpen, setIsInfoOpen] = useState(false);
    const [isSupportOpen, setIsSupportOpen] = useState(false);
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle email submission logic here
    };

    return (
        <div>
            <footer className="row p-5 bg-dark text-light text-opacity-75">
                {/* Newsletter Section */}
                <form className="col-lg-3 col-md-6 mb-4" onSubmit={handleSubmit}>
                    <h4 className="fs-4 text-center">OUR NEWSLETTER</h4>
                    <div className="subscribe py-3">
                        <p className="mt-4 opacity-75">
                            Get updates on special discounts.
                        </p>
                        <TextField
                            className="form-control mt-3 px-3 text-bg-secondary border-danger"
                            placeholder="Email..."
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <Button
                            type="submit"
                            className="mt-3 w-100 text-bg-danger"
                        >
                            SEND MESSAGE
                        </Button>
                    </div>
                </form>

                {/* Welcome Section */}
                <div className="col-lg-3 col-md-6 mb-4">
                    <h4 className="fs-5">Welcome to the Leading Museum of Modern Art.</h4>
                    <div className="contact-info p-3">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="d-flex align-items-center mb-2">
                                <img height={20} src={info.icon} alt={info.text} />
                                <span className="p-2">{info.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Information Links Section */}
                <div className="col-lg-3 col-md-6 mb-4">
                    <Button
                        className="btn border-0 text-light opacity-75 d-lg-none"
                        onClick={() => setIsInfoOpen(!isInfoOpen)}
                        aria-expanded={isInfoOpen}
                    >
                        INFORMATION {isInfoOpen ? "▲" : "▼"}
                    </Button>
                    <div className={`d-lg-block ${isInfoOpen ? "" : "d-none"}`}>
                        <h4 className="footer-title d-none d-lg-block">INFORMATION</h4>
                        <ul className="list-unstyled p-3">
                            {infoLinks.map((link, index) => (
                                <li key={index}>
                                    <a className="text-opacity-75 text-light hover:text-danger" href={link.route}>
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Support Links Section */}
                <div className="col-lg-3 col-md-6 mb-4">
                    <Button
                        className="btn border-0 text-light opacity-75 d-lg-none"
                        onClick={() => setIsSupportOpen(!isSupportOpen)}
                        aria-expanded={isSupportOpen}
                    >
                        SUPPORT {isSupportOpen ? "▲" : "▼"}
                    </Button>
                    <div className={`d-lg-block ${isSupportOpen ? "" : "d-none"}`}>
                        <h4 className="footer-title d-none d-lg-block">SUPPORT</h4>
                        <ul className="list-unstyled p-3">
                            {supportLinks.map((link, index) => (
                                <li key={index}>
                                    <a className="text-opacity-75 text-light hover:text-danger" href={link.route}>
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Social Media & Copyright Section */}
                <div className="text-center mt-5">
                    <div className="mb-4">
                        <a href="https://www.facebook.com/yourmuseum" className="me-3 text-light" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <i className="fab fa-facebook hover:text-danger"></i>
                        </a>
                        <a href="https://www.google.com/" className="me-3 text-light" target="_blank" rel="noopener noreferrer" aria-label="Google">
                            <i className="fab fa-google hover:text-danger"></i>
                        </a>
                        <a href="https://www.instagram.com/yourmuseum" className="me-3 text-light" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <i className="fab fa-instagram hover:text-danger"></i>
                        </a>
                        <a href="https://www.linkedin.com/in/yourmuseum" className="me-3 text-light" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <i className="fab fa-linkedin hover:text-danger"></i>
                        </a>
                        <a href="https://github.com/yourmuseum" className="text-light" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <i className="fab fa-github hover:text-danger"></i>
                        </a>
                    </div>

                    <div className="bg-black bg-opacity-25 p-2">
                        <p>© 2024 Museum. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;
