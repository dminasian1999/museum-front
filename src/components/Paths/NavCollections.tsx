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
import CategoryCard from "../CategoryCard";
import { categories } from "../../utils/constants";

const NavCollections = () => {
    return (
        <section className="container py-5">
            <h2 className="text-center mb-4 text-danger">Our Collections</h2>
            <div className="row g-4">
                {categories.map((cat, index) => (
                    <div className="col-md-4 col-6" key={index}>
                        <CategoryCard category={cat} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default NavCollections;
