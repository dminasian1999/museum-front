import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Navigation, Pagination} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import React, {useState} from "react";
import {motion} from "framer-motion";
import {useLocation} from "react-router-dom";
import slider1 from "../../assets/images/slider/slider-1.jpg";
import slider2 from "../../assets/images/slider/slider-2.jpg";
import slider3 from "../../assets/images/slider/slider-3.jpg";
import ModalPic from "../ModalPic";

const swiperOptions = {
    loop: true,
    autoplay: {delay: 5000, disableOnInteraction: false},
    navigation: true,
    slidesPerView: 1,
    modules: [Autoplay, Navigation],
};

interface propT {
    gallery: string[];
}

const SecSlider = ({gallery}: propT) => {
    const pathSegment = useLocation().pathname.split("/")[1];
    const isHomePage = pathSegment === '' || pathSegment === 'home';
    const [showModal, setShowModal] = useState(false);
    const [active, setActive] = useState("");

    return (
        <div className="hero-section">
            {isHomePage ? (
                <Swiper {...swiperOptions}>
                    <SwiperSlide>
                        <motion.div
                            className="hero-single"
                            style={{backgroundImage: `url(${slider1})`}}
                            initial={{opacity: 0, y: 50}}
                            animate={{opacity: 1, y: 0}}
                            transition={{duration: 1}}
                        >
                            <div className="container">
                                <div className="row align-items-center">
                                    <div className="col-md-10 col-lg-10 mx-auto">
                                        <motion.div
                                            className="hero-content text-center"
                                            initial={{opacity: 0, y: 30}}
                                            animate={{opacity: 1, y: 0}}
                                            transition={{delay: 0.5, duration: 1}}
                                        >
                                            <motion.h1
                                                className="hero-title"
                                                initial={{opacity: 0, y: 20}}
                                                animate={{opacity: 1, y: 0}}
                                                transition={{delay: 0.5, duration: 1}}
                                            >
                                                Enjoy your journey through time and May the stories of the past ignite
                                                your curiosity and enrich your spirit!
                                            </motion.h1>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <motion.div
                            className="hero-single"
                            style={{backgroundImage: `url(${slider2})`}}
                            initial={{opacity: 0, y: 50}}
                            animate={{opacity: 1, y: 0}}
                            transition={{duration: 1}}
                        >
                            <div className="container">
                                <div className="row align-items-center">
                                    <div className="col-md-10 col-lg-10 mx-auto">
                                        <motion.div
                                            className="hero-content text-center"
                                            initial={{opacity: 0, y: 30}}
                                            animate={{opacity: 1, y: 0}}
                                            transition={{delay: 0.5, duration: 1}}
                                        >
                                            <motion.h1
                                                className="hero-title"
                                                initial={{opacity: 0, y: 20}}
                                                animate={{opacity: 1, y: 0}}
                                                transition={{delay: 0.5, duration: 1}}
                                            >
                                                Explore the vibrant tapestry of Armenian history, let the echoes of
                                                history inspire you!
                                            </motion.h1>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <motion.div
                            className="hero-single"
                            style={{backgroundImage: `url(${slider3})`}}
                            initial={{opacity: 0, y: 50}}
                            animate={{opacity: 1, y: 0}}
                            transition={{duration: 1}}
                        >
                            <div className="container">
                                <div className="row align-items-center">
                                    <div className="col-md-10 col-lg-10 mx-auto">
                                        <motion.div
                                            className="hero-content text-center"
                                            initial={{opacity: 0, y: 30}}
                                            animate={{opacity: 1, y: 0}}
                                            transition={{delay: 0.5, duration: 1}}
                                        >
                                            <motion.h1
                                                className="hero-title"
                                                initial={{opacity: 0, y: 20}}
                                                animate={{opacity: 1, y: 0}}
                                                transition={{delay: 0.5, duration: 1}}
                                            >
                                                Enter a world of art, culture, and heritage, where every piece speaks
                                                of a timeless legacy!
                                            </motion.h1>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </SwiperSlide>
                </Swiper>
            ) : (
                <div className="col-lg-6 mb-4">
                    <div className="image-section position-relatve">
                        <Swiper
                            modules={[Navigation, Pagination]}
                            spaceBetween={10}
                            slidesPerView={3}
                            navigation
                            pagination={{clickable: true}}
                            className="gallery-swiper mt-3"
                        >
                            {gallery.map((img, index) => (
                                <SwiperSlide key={index} className="h-50 w-100 object-fit-cover">
                                    <img
                                        className="img-fluid rounded shadow-sm  h-100"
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
                        {showModal && (
                            <ModalPic
                                gallery={gallery}
                                active={active}
                                close={() => setShowModal(false)}
                            />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SecSlider;
