import React from "react";
import {useLocation} from "react-router-dom";
import headerEntryBg from "../assets/images/headerEntryBg.jpg";

const HeaderEntry = () => {
    const pathSegment = useLocation().pathname.split("/")[1];
    return (
        <div className="text-center text-danger-emphasis fs-1 fst-italic text-uppercase text-decoration-underline">
            <img
                src={headerEntryBg}
                alt="Header Background"
                style={{height: "150px", width: "100%", objectFit: "cover"}}
            />
            <p>{pathSegment}</p>
        </div>
    );
};

export default HeaderEntry;
