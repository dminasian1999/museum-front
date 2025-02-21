import {authorities} from "../../utils/constants";

const SecAuthority = () => {
    return (
        <div className="team-area bg py-3">
            <div className="container">
                <div className="row">
                    <div className="col-lg-5 mx-auto">
                        <div className="site-heading text-center">
                            <span className="site-title-tagline">Authority</span>
                            <h2 className="site-title">Meet Our Authority</h2>
                            <p>
                                It is a long established fact that a reader will be distracted
                            </p>
                        </div>
                    </div>
                </div>
                <div className="row ">
                    {authorities.map(auth => (
                        <div className="col-md-6 col-lg-4">
                            <div className="team-item d-flex flex-column " style={{height: "350px"}}>
                                <div className="team-pic h-75">
                                    <img className={'w-100 h-100 object-fit-cover'} src={auth.pic} alt={auth.name}/>
                                </div>
                                <div className="team-social">
                                    <a href="#">
                                        <i className="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#">
                                        <i className="fab fa-twitter"></i>
                                    </a>
                                    <a href="#">
                                        <i className="fab fa-linkedin-in"></i>
                                    </a>
                                    <a href="#">
                                        <i className="fab fa-youtube"></i>
                                    </a>
                                </div>
                                <div className="team-content">
                                    <div className="team-bio">
                                        <h5>
                                            <a href="#">{auth.name}k</a>
                                        </h5>
                                        <span>{auth.role}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default SecAuthority
