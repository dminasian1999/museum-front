import React, {useState} from 'react';
import {defaultPic} from "../../utils/constants";
import ModalPic from "../ModalPic";
import calendarIcon from "../../assets/icons/calendar.png";
import {PostT} from "../../utils/types";
import {useAppSelector} from "../../app/hooks";
import {useNavigate, useParams} from "react-router-dom";
// Import Swiper React components and styles
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {Navigation, Pagination} from 'swiper/modules';

const PostBody = ({post}: { post: PostT }) => {
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const user = useAppSelector((state) => state.user.profile);
    const token = useAppSelector((state) => state.token);
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [showModal, setShowModal] = useState(false);
    const [active, setActive] = useState("");

    const formatDate = (date: string | undefined) =>
        date && new Date(date).toLocaleDateString("en-US");

    return (
        <div className="card-body">
            {errorMessage && <p className="text-danger text-center">{errorMessage}</p>}
            <section className="post-main p-1 bg-secondary-subtle clearfix"
            >
                {/* Image Section */}
                <div className="float-end col-md-6  col-12 ms-2 mb-2 zoomable"
                >
                    <img
                        style={{cursor: "pointer"}}

                        className="w-100 rounded"
                        src={post.gallery[1] || defaultPic}
                        alt="Post"
                        onClick={() => {
                            setShowModal(true);
                            setActive(`${defaultPic}`);
                        }}
                    />
                    {post.gallery?.length > 0 && (
                        <Swiper
                            modules={[Navigation, Pagination]}
                            spaceBetween={10}
                            slidesPerView={3}
                            navigation
                            pagination={{clickable: true}}
                            className="gallery-swiper p-2"
                        >
                            {post.gallery?.map((img, index) => (
                                <SwiperSlide key={index}>
                                    <img
                                        style={{cursor: "pointer"}}

                                        height={100}
                                        className="w-100 rounded shadow-lg object-fit-cover"
                                        src={img}
                                        alt={`Gallery ${index + 1}`}
                                        onClick={() => {
                                            setShowModal(true);
                                            setActive(img);
                                        }}
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    )}
                    {showModal && (
                        <ModalPic
                            gallery={post.gallery}
                            active={active}
                            close={() => setShowModal(false)}
                        />
                    )}
                </div>

                {/* Rest of your component remains the same */}
                <h1 className="title text-center text-danger-emphasis  text-capitalize">{post.title}</h1>
                <div className="detail-item gap-5 mb-2 text-center">
                    {post.category}
                </div>

                <div className="d-flex justify-content-center align-items-center text-muted mb-2">
                    <img
                        src={calendarIcon}
                        alt="Calendar Icon"
                        className="me-2"
                        height={18}
                    />
                    {formatDate(post.dateFrom)}{" "}
                    {post.dateFrom && post.dateTo && <span className="mx-1"> - </span>}{" "}
                    {formatDate(post.dateTo)}
                </div>
                <hr/>
                <p className="ls-widest m-2">{post.description}</p>
                <hr/>
                <div className="details-section border-top pt-4 d-flex flex-column">
                    {post.creator && (
                        <div className="row mb-2">
                            <div className="col-4 fw-bold text-secondary">Creator:</div>
                            <div className="col-8">{post.creator}</div>
                        </div>
                    )}
                    {post.provenance && (
                        <div className="row mb-2">
                            <div className="col-4 fw-bold text-secondary">Provenance:</div>
                            <div className="col-8">{post.provenance}</div>
                        </div>
                    )}
                    {post.dimensions && (
                        <div className="row mb-2">
                            <div className="col-4 fw-bold text-secondary">Dimensions:</div>
                            <div className="col-8">{post.dimensions}</div>
                        </div>
                    )}
                    {post.materials!.length > 0 && (
                        <div className="row mb-2">
                            <div className="col-4 fw-bold text-secondary">Materials:</div>
                            <div className="col-8">{post.materials!.join(", ")}</div>
                        </div>
                    )}
                    {post.century && (
                        <div className="row mb-2">
                            <div className="col-4 fw-bold text-secondary">Century:</div>
                            <div className="col-8">{post.century}th</div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default PostBody;
