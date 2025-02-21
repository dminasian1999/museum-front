import React from 'react';
import Gallery from "../Gallery";

const NavGallery = () => {
    return (
        <section className="container py-5 text-center">
            <h2 className="text-uppercase text-warning mb-4">Our Gallery</h2>
            <div className="row">
                <p className="text-muted">Explore the beauty of our artifacts and exhibits through a curated
                    gallery.</p>
                {/* Slider Component Placeholder */}
                <div className="bg-secondary text-light rounded p-5">Slider Coming Soon</div>
            </div>
            <Gallery gallery={[]}/>
        </section>
    );
};

export default NavGallery;
