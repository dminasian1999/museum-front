import React, {useRef, useState} from "react";

const SecVideo = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handlePlayClick = () => {
        if (videoRef.current) {
            videoRef.current.play();
            setIsPlaying(true);
        }
    };

    return (
        <div
            className="video-area"
            style={{
                height: "500px",
                backgroundImage:
                    'url(https://img.cmc-terrasanta.org/t/2022/faf19ae0-de62-4a4f-9307-01a2b4c45c26.jpg)',
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
            }}
        >
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-12">
                        <div className="video-wrapper" style={{position: "relative"}}>
                            {!isPlaying && (
                                <button
                                    onClick={handlePlayClick}
                                    className="btn play-button"
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        left: "50%",
                                        transform: "translate(-50%, -50%)",
                                        zIndex: 2,
                                        background: "rgba(0, 0, 0, 0.6)",
                                        border: "none",
                                        borderRadius: "50%",
                                        width: "80px",
                                        height: "80px",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        cursor: "pointer",
                                    }}
                                >
                                    <i
                                        className="fas fa-play"
                                        style={{color: "#fff", fontSize: "2rem"}}
                                    ></i>
                                </button>
                            )}
                            <video
                                ref={videoRef}
                                controls
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    opacity: isPlaying ? 1 : 0,
                                    transition: "opacity 0.5s ease",
                                }}
                                onPlay={() => setIsPlaying(true)}
                            >
                                <source
                                    src="https://cmcterrasanta-eu.s3.amazonaws.com/2022/9cc0d781-6eef-458b-bb2e-3c96d027da06.mp4"
                                    type="video/mp4"
                                />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecVideo;
