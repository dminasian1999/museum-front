// import React from 'react';
// import CategoryCard from "../../other/CategoryCard";
// import { categories } from "../../../utils/constants";
//
// const NavCollections = () => {
//     return (
//         <section className="container mx-auto py-10 px-4">
//             <h2 className="text-center mb-8 text-2xl md:text-3xl text-red-600 font-bold">Our Collections</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                 {categories.map((cat, index) => (
//                     <CategoryCard category={cat} key={index} isGridView={true} />
//                 ))}
//             </div>
//         </section>
//     );
// };
//
// export default NavCollections;
import React from 'react';
import HeaderEntry from "../HeaderEntry";
import {categories} from "../../utils/constants";
import {Link} from "react-router-dom";

const NavCollections = () => {
    return (
        <div>
            <HeaderEntry/>
            <div className="collection-area py-1">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mx-auto">
                            <div className="site-heading text-center">
                                <h2 className="site-title">Explore The Collections</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row popup-collection">
                        {categories.map((cat) => (
                            <div className="col-md-4 col-6">
                                <div className="collection-item" style={{height: "300px"}}>
                                    <div className="collection-img">
                                        <img className={'w-100 h-100 object-fit-cover'} src={cat.pic} alt={cat.cat}/>
                                    </div>
                                    <div className="collection-content">
                                        <Link to={`/collections/${cat.cat}`}>
                                            <div className="collection-info">
                                                <h4 className="collection-title">{cat.cat}</h4>
                                            </div>
                                        </Link>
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

export default NavCollections;
