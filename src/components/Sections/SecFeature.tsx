import React from 'react';
import {infoCards} from '../../utils/constants';
import styles from '../../css_modules/SecFeature.module.css';

const SecFeature = () => {
    return (
        <section className={`${styles.featureArea} py-5`}>
            <div className="container">
                <div className={styles.featureWrapper}>
                    <div className="row">
                        {infoCards.map((item, index) => (
                            <div key={index} className="col-sm-6 col-md-4 mb-4">
                                <div className={`${styles.featureItem} p-3 text-center h-100`}>
                                    <div className={`${styles.featureIcon} mb-3`}>
                                        <img
                                            className="img-fluid bg-light rounded-circle p-1 w-25"
                                            src={item.logo}
                                            alt={item.title}
                                        />
                                    </div>
                                    <div className={styles.featureContent}>
                                        <h4 className="mb-2 text-light">{item.title}</h4>
                                        <p>{item.subtitle}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SecFeature;
