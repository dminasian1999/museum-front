import {infoCards} from "../../utils/constants";

const SecFeature = () => {
    return (
        <div className="feature-area ">
            <div className="container">
                <div className="feature-wrapper">
                    <div className="row">
                        {infoCards.map((item) => (
                            <div className="col-sm-4 ">
                                <div
                                    className="feature-item ">
                                    <div className="feature-icon">
                                        <img className={'w-50 bg-light rounded-circle p-1'} src={item.logo} alt=""/>
                                    </div>
                                    <div className="feature-content text-light">
                                        <h4>{item.title}</h4>
                                        <p>{item.subtitle}</p>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </div>

    );
};

export default SecFeature;
