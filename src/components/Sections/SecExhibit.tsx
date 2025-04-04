import React, {useContext, useEffect} from "react";
import {MuzContext} from "../../utils/context";
import {defaultPic} from "../../utils/constants";
import {searchPost} from "../../features/api/postActions";
import {Link} from "react-router-dom";

const SecExhibit = () => {
    const {searchResults, setSearchResults} = useContext(MuzContext);
    const formatDate = (date: string | undefined) =>
        date && new Date(date).toLocaleDateString("en-US");


    useEffect(() => {
        searchPost('dateFrom', true, {}).then(setSearchResults).catch(console.error);
    }, []);

    return (
        <div className="exhibition-area py-120">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 mx-auto">
                        <div className="site-heading text-center">
                            <span className="site-title-tagline">Our Blog</span>
                            <h2 className="site-title text-white">Latest News</h2>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {searchResults[0] && <div className="col-md-6 col-lg-4">
                        <Link to={`/post/${searchResults[0].id}`} className="exhibition-item">
                            <div className="exhibition-item">
                                <div className="exhibition-img">
                                    <img src={searchResults[0].gallery[0] || defaultPic} alt="Exhibition"/>
                                </div>
                                <div className="exhibition-content">
                                    <div className="exhibition-meta">Exhibition</div>
                                    <h4 className="exhibition-title">
                                        <a href="#">{searchResults[0].title}
                                            {/*The Exhibits Cover All Time Of The Egyptian Civilization*/}
                                        </a>
                                    </h4>
                                    <div className="exhibition-date">
                                        {formatDate(searchResults[0].dateFrom)}{" "}
                                        {searchResults[0].dateFrom && searchResults[0].dateTo &&
                                            <span className="mx-1"> - </span>}{" "}
                                        {formatDate(searchResults[0].dateTo)}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>}
                    {searchResults[1] && <div className="col-md-6 col-lg-4">
                        <Link to={`/post/${searchResults[1].id}`} className="exhibition-item">

                            <div className="exhibition-item mt-lg-5">
                                <div className="exhibition-img">
                                    <img src={searchResults[1].gallery[0] || defaultPic} alt="Exhibition"/>
                                </div>
                                <div className="exhibition-content">
                                    <div className="exhibition-meta">Exhibition</div>
                                    <h4 className="exhibition-title">
                                        <a href="#">{searchResults[1].title}
                                            {/*The Exhibits Cover All Time Of The Egyptian Civilization*/}
                                        </a>
                                    </h4>
                                    <div className="exhibition-date">
                                        {formatDate(searchResults[1].dateFrom)}{" "}
                                        {searchResults[1].dateFrom && searchResults[1].dateTo &&
                                            <span className="mx-1"> - </span>}{" "}
                                        {formatDate(searchResults[1].dateTo)}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>}
                    {searchResults[2] && <div className="col-md-6 col-lg-4">
                        <Link to={`/post/${searchResults[2].id}`} className="exhibition-item">
                            <div className="exhibition-item">
                                <div className="exhibition-img">
                                    <img src={searchResults[2].gallery[0] || defaultPic} alt="Exhibition"/>
                                </div>
                                <div className="exhibition-content">
                                    <div className="exhibition-meta">Exhibition</div>
                                    <h4 className="exhibition-title">
                                        <a href="#">{searchResults[2].title}
                                            {/*The Exhibits Cover All Time Of The Egyptian Civilization*/}
                                        </a>
                                    </h4>
                                    <div className="exhibition-date">
                                        {formatDate(searchResults[2].dateFrom)}{" "}
                                        {searchResults[2].dateFrom && searchResults[2].dateTo &&
                                            <span className="mx-1"> - </span>}{" "}
                                        {formatDate(searchResults[2].dateTo)}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>}
                </div>
            </div>
        </div>

    );
};

export default SecExhibit;
