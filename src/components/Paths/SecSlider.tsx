import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Navigation} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import {motion} from "framer-motion"; // Import Framer Motion
import slider1 from "../../assets/img/slider/slider-1.jpg";
import slider2 from "../../assets/img/slider/slider-2.jpg";
import slider3 from "../../assets/img/slider/slider-3.jpg";

// Define Swiper options
const swiperOptions = {
    loop: true,
    autoplay: {delay: 5000, disableOnInteraction: false},
    navigation: true,
    slidesPerView: 1,
    modules: [Autoplay, Navigation],
};

const SecSlider = () => {
    return (
        <div className="hero-section">
            <Swiper {...swiperOptions}>
                {/* Slide 1 */}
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
                                            Enjoy your journey through time and May the stories of the past ignite your
                                            curiosity and enrich your spirit!
                                        </motion.h1>

                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </SwiperSlide>

                {/* Slide 2 */}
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
                                            Explore the vibrant tapestry of Armenian history, let the echoes of history
                                            inspire you!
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
                                            Enter a world of art, culture, and heritage,where every piece speaks of a
                                            timeless legacy!
                                        </motion.h1>

                                    </motion.div>
                                </div>

                            </div>
                        </div>
                    </motion.div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default SecSlider;
