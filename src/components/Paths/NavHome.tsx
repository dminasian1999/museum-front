import React from "react";
import Carousel from "../Carousel";
import SecInfo from "../Sections/SecInfo";
import SecHistory from "../Sections/SecHistory";
import NavCollections from "./NavCollections";
import SecAboutMuseum from "../Sections/SecAboutMuseum";
import NavGallery from "./NavGallery";
import SecAboutUs from "../Sections/SecAboutUs";
import MuzMap from "../MuzMap";

const NavHome = () => {
    return   (
        <div className="bg-light">
            {/* Hero Carousel */}
            <section className="mb-5" style={{ backgroundImage: "url('/images/hero-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
                <Carousel />
            </section>

            {/* About Museum Section */}
            <section className="py-5 bg-white shadow-sm" style={{ backgroundImage: "url('/images/about-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
                <SecAboutMuseum />
            </section>

            {/* History Section */}
            <section className="py-5 text-white" style={{ backgroundColor: "#2c3e50", backgroundImage: "url('/images/history-bg.jpg')", backgroundBlendMode: "overlay", backgroundSize: "cover", backgroundPosition: "center" }}>
                <SecHistory />
            </section>

            {/* Collections Section */}
            <section className="py-5" style={{ backgroundImage: "url('/images/collections-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center", color: "#ffffff" }}>
                <NavCollections />
            </section>

            {/* Gallery Section */}
            <section className="py-5 bg-white shadow-sm" style={{ backgroundImage: "url('/images/gallery-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
                <NavGallery />
            </section>

            {/* Museum Map Section */}
            <section className="py-5 text-white" style={{ backgroundColor: "#34495e", backgroundImage: "url('/images/map-bg.jpg')", backgroundBlendMode: "overlay", backgroundSize: "cover", backgroundPosition: "center" }}>
                <div className="container text-center mb-4">
                    <h2 className="fw-bold">Visit Our Museum</h2>
                    <p className="text-muted">Take a virtual tour or find us on the map below.</p>
                </div>
                <MuzMap />
            </section>

            {/* About Us Section */}
            <section className="py-5 bg-light" style={{ backgroundImage: "url('/images/aboutus-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
                <SecAboutUs />
            </section>

            {/* Information Section */}
            <section className="py-5 bg-white shadow-sm" style={{ backgroundImage: "url('/images/info-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
                <SecInfo />
            </section>
        </div>
    );
};

export default NavHome;
