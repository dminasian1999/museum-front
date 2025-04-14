import React from 'react';
import HeaderEntry from "./HeaderEntry";

const PrivacyPolicy = () => {
    return (
        <>
            <HeaderEntry/>
            <div className="pt-120 pb-120">
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <div className="terms-content">
                                <h3>Privacy Policy</h3>
                                <p>
                                    We value your privacy and are dedicated to protecting your personal information with
                                    the highest standards of care. Our practices are designed to ensure transparency and
                                    provide you with control over your data. Every detail is handled securely so you can
                                    trust us with your information.
                                </p>
                            </div>
                            <div className="terms-content">
                                <h3>Collect Information</h3>
                                <p>
                                    We collect information to enhance your experience on our platform. This includes
                                    data you voluntarily provide and technical details gathered automatically to
                                    optimize our service. Our approach ensures we only gather what is necessary while
                                    respecting your privacy.
                                </p>
                            </div>
                            <div className="terms-content">
                                <h3>Usage of Information</h3>
                                <p>
                                    The information collected is used to personalize your experience and improve our
                                    offerings. We analyze data trends to streamline site functionality, refine customer
                                    service, and deliver content tailored to your interests. In addition, aggregated
                                    data aids in internal decision-making while maintaining individual privacy.
                                </p>
                                <p>
                                    Our goal is to use your data responsibly, ensuring that every interaction with our
                                    platform is both efficient and secure.
                                </p>
                            </div>
                            <div className="terms-content">
                                <h3>Security Of User Data</h3>
                                <p>
                                    Protecting your data is our top priority. We employ advanced security measures to
                                    guard against unauthorized access or alterations. Regular audits and updates help us
                                    maintain the highest level of protection for your information:
                                </p>
                                <ul className="terms-list ms-4">
                                    <li>Encrypt data during transmission and storage.</li>
                                    <li>Maintain up-to-date security protocols and software.</li>
                                    <li>Perform regular vulnerability assessments.</li>
                                    <li>Enforce strict access controls across our systems.</li>
                                    <li>Provide continuous training on data protection for our staff.</li>
                                    <li>Regularly review and improve our security measures.</li>
                                </ul>
                            </div>
                            <div className="terms-content">
                                <h3>Copyright and Security</h3>
                                <p>
                                    Our content is protected by copyright laws and is intended for personal use only. We
                                    are committed to securing our intellectual property and preventing unauthorized use
                                    of our materials. Our robust security practices ensure that both our digital content
                                    and your data remain safe from misuse or infringement.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PrivacyPolicy;
