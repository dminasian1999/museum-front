import React from 'react';
import {Modal} from "react-bootstrap";
import {Button} from "@mui/material";

interface Props {
    gallery: (string | undefined)[];
    active: string;
    close: () => void;
}

const ModalPic: React.FC<Props> = ({gallery, active, close}) => {
    return (
        <Modal show={!!active} onHide={close} size="lg" centered>
            <Modal.Header closeButton>
                <Modal.Title>Gallery Preview</Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ padding: 0, overflow: 'hidden' }}>
                <div
                    id="carouselExampleAutoplaying"
                    className="carousel slide"
                    data-bs-ride="carousel"
                >
                    <div className="carousel-inner" style={{ height: "400px" }}>
                        {gallery.map((img, index) => (
                            <div
                                className={`carousel-item ${active === img ? "active" : ""}`}
                                key={index}
                            >
                                <img
                                    src={img || ""}
                                    className="d-block w-100 h-100 object-fit-contain"
                                    alt={`Gallery item ${index + 1}`}
                                />
                            </div>
                        ))}
                    </div>
                    <Button
                        className="carousel-control-prev"
                        data-bs-target="#carouselExampleAutoplaying"
                        data-bs-slide="prev"
                    >
                        <span
                            className="carousel-control-prev-icon"
                            aria-hidden="true"
                        ></span>
                        <span className="visually-hidden">Previous</span>
                    </Button>
                    <Button
                        className="carousel-control-next"
                        data-bs-target="#carouselExampleAutoplaying"
                        data-bs-slide="next"
                    >
                        <span
                            className="carousel-control-next-icon"
                            aria-hidden="true"
                        ></span>
                        <span className="visually-hidden">Next</span>
                    </Button>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button color="secondary" onClick={close}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ModalPic;
