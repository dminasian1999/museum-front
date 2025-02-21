import React from 'react';
import {Modal} from "react-bootstrap";
import {Swiper, SwiperSlide} from 'swiper/react';
import {Keyboard, Navigation, Pagination, Zoom} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/zoom';

interface Props {
    gallery: (string | undefined)[];
    active: string;
    close: () => void;
}

const ModalPic: React.FC<Props> = ({gallery, active, close}) => {
    // Find the initial slide index based on the active image
    const initialSlide = gallery.findIndex(img => img === active);

    return (
        <Modal
            show={!!active}
            onHide={close}
            size="lg"
            centered
            dialogClassName="modal-90w"
        >
            <Modal.Header closeButton>
                {/*<Modal.Title>Gallery Preview</Modal.Title>*/}
            </Modal.Header>
            <Modal.Body style={{padding: 0, overflow: 'hidden'}}>
                <Swiper
                    modules={[Navigation, Pagination, Keyboard, Zoom]}
                    initialSlide={initialSlide >= 0 ? initialSlide : 0}
                    navigation
                    pagination={{clickable: true}}
                    keyboard={{enabled: true}}
                    zoom={true}
                    style={{height: '500px'}}
                    className="modal-gallery-swiper rounded-bottom-3"
                >
                    {gallery.map((img, index) => (
                        <SwiperSlide key={index}>
                            <div className="swiper-zoom-container">
                                <img
                                    src={img || ""}
                                    alt={`Gallery item ${index + 1}`}
                                    className="w-100 h-100 object-fit-contain"
                                    loading="lazy"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Modal.Body>

        </Modal>
    );
};

export default ModalPic;
