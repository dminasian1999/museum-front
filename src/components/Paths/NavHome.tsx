import React from "react";
import MuzMap from "../MuzMap";
import SecExhibit from "../Sections/SecExhibit";
import SecVideo from "../Sections/SecVideo";
import SecSlider from "./SecSlider";
import SecFeature from "../Sections/SecFeature";
import SecAbout from "../Sections/SecAbout";
import SecCollection from "../Sections/SecCollection";

const NavHome = () => {
    return (
        <div className="bg-light">
            <SecSlider gallery={[]}/>
            <SecFeature/>
            <SecAbout/>
            <MuzMap/>
            <SecCollection/>
            <SecExhibit/>
            <SecVideo/>

        </div>
    );
};

export default NavHome;
