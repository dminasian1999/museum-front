import MuzMap from "../MuzMap";
import SecExhibit from "../Sections/SecExhibit";
import SecSlider from "./SecSlider";
import SecFeature from "../Sections/SecFeature";
import SecCollection from "../Sections/SecCollection";

export default function NavHome() {
    return <>
        <SecSlider/>
        <SecFeature/>
        <SecCollection/>
        <MuzMap/>
        <SecExhibit/>
    </>;
}
