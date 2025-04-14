import React from 'react';
import HeaderEntry from "./HeaderEntry";

const TermsOfService = () => {
    return (
        <div>
            <HeaderEntry/>
            <div className="py-120">
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <div className="terms-content">
                                <h3>Our Service Commitment</h3>
                                <p>
                                    Every detail of our operation is crafted to deliver exceptional performance. Our
                                    dedicated team ensures that our services remain reliable, efficient, and
                                    customer-focused at all times.
                                </p>
                            </div>
                            <div className="terms-content">
                                <h3>Cookie Usage</h3>
                                <p>
                                    To enhance your browsing experience, we use cookies to tailor content, analyze site
                                    traffic, and improve overall performance. By using our website, you agree to our
                                    cookie practices.
                                </p>
                            </div>
                            <div className="terms-content">
                                <h3>Payment Options</h3>
                                <p>
                                    We offer a range of secure payment methods to make your transactions convenient and
                                    safe. Your privacy is our priority, with every transaction encrypted to meet high
                                    security standards.
                                </p>
                            </div>
                            <div className="terms-content">
                                <h3>Refund & Return Policy</h3>
                                <p>
                                    If you are not completely satisfied with your purchase, we offer a clear refund
                                    policy to address your concerns. Our process is designed to be fair and swift,
                                    ensuring that valid requests are resolved efficiently.
                                </p>
                                <p>
                                    We recommend reviewing our detailed refund instructions and contacting our support
                                    team for any clarification. Your satisfaction and trust remain our top priorities.
                                </p>
                            </div>
                            <div className="terms-content">
                                <h3>Linking Guidelines</h3>
                                <p>
                                    We welcome the sharing of our content with proper recognition. Please ensure that
                                    any links to our material maintain the integrity of the original work and include
                                    appropriate credit.
                                </p>
                                <ul className="terms-list ms-4">
                                    <li>Reproduce the content exactly as provided.</li>
                                    <li>Include a clear attribution to the source.</li>
                                    <li>Provide a direct link back to our page.</li>
                                    <li>Ensure that the context of the original material is preserved.</li>
                                    <li>Consult us if you require any modifications.</li>
                                </ul>
                            </div>
                            <div className="terms-content">
                                <h3>Legal Disclaimer</h3>
                                <p>
                                    All materials on this website are presented "as is" without any guarantees,
                                    expressed or implied. We are not responsible for any inaccuracies or errors, and you
                                    agree to use the information at your own risk.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
