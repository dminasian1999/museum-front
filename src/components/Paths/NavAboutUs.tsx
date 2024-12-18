import React from 'react';
import HeaderEntry from "../HeaderEntry";
import SecAboutUs from "../Sections/SecAboutUs";
import SecInfo from "../Sections/SecInfo";

const NavAboutUs = () => {
    return (
        <div>
            <HeaderEntry/>
            <SecAboutUs/>
            <SecInfo />
        </div>
    );
};

export default NavAboutUs;
