
import React from "react";
import {Link} from "react-router-dom";

interface CategoryCardProps {
    category: {
        cat: string;
        pic: string | null;
    };
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
    return (
        <Link to={`/collections/${category.cat}`}>
            <div
                className={"card shadow-lg border-0 rounded-lg overflow-hidden hover-effect" }
                style={{
                    width:  "col-md-6 " ,
                    margin: "1rem",
                    textAlign: "center",
                }}
            >
                <div className="" style={{height: "12rem", overflow: "hidden"}}>
                    {category.pic ? (
                        <img
                            src={category.pic}
                            alt={`${category.cat} image`}
                            className="card-img-top object-fit-cover w-100 h-100"
                            style={{
                                objectPosition: "center center",
                            }}
                        />
                    ) : (
                        <div
                            className="d-flex  h-100 justify-content-center align-items-center bg-light"
                            style={{
                                color: "#aaa",
                                fontSize: "1rem",
                                textTransform: "uppercase",
                                fontWeight: "bold",
                            }}
                        >
                            No Image
                        </div>
                    )}
                </div>
                <div className="card-body bg-secondary-subtle">
                    <h4
                        className="card-title text-truncate"
                        style={{
                            marginBottom: "0.5rem",
                            fontWeight: "600",
                            fontSize: "clamp(14px, 1.8vw, 20px)", // Dynamic font size
                            color: "#333",
                        }}
                    >
                        {category.cat}
                    </h4>
                </div>
            </div>
        </Link>
    );
};

export default CategoryCard;
