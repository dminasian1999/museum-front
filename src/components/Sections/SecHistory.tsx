import React from 'react';
import {secHistory} from "../../utils/constants";

const SecHistory = () => {
    return (
        <section className="py-5 text-white container bg-dark" style={{
            backgroundImage: "url('/images/history-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center"
        }}>
            <div className="row align-items-center">
                <div className="col-md-6 mb-4">
                    <img
                        className="img-fluid rounded shadow"
                        src={secHistory.pic}
                        alt="History of Museums"
                    />
                </div>
                <div className="col-md-6 text-start text-light">
                    <h2 className="text-uppercase text-danger-emphasis">
                        {secHistory.title}
                    </h2>
                    <p className="text-light mt-3">{secHistory.text}</p>
                    <button className="btn btn-danger mt-3 text-uppercase">
                        Explore Events
                    </button>
                </div>
            </div>
        </section>
        // <section className="py-5 text-white" style={{ backgroundColor: "#2c3e50", backgroundImage: "url('/images/history-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
        //
        //     <div className="container text-center">
        //         <h2 className="fw-bold">Our History</h2>
        //         <p className="text-muted">Explore the rich history of our museum through time.</p>
        //     </div>
        // </section>
    );
};

export default SecHistory;
