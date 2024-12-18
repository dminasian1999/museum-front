import React, {useContext} from 'react';
import SearchPMInput from "./SearchPMInput";
import ViewToggle from "../Navigation/ViewToggle";
import SearchPMResults from "./SearchPMResults";
import {MuzContext} from "../../utils/context";
import Sorting from "./Sorting";
import HeaderEntry from "../HeaderEntry";
import {useLocation} from "react-router-dom";

const SearchPMain = () => {
    const { isSideBarOpen, setIsSideBarOpen} = useContext(MuzContext);
    const location = useLocation();
    const pathParts = location.pathname.split(`/`);
    const isCollection = pathParts[1] === "collections";
    const category = pathParts[2] ? decodeURIComponent(pathParts[2]) : null;



    return (<>
            {/*<HeaderEntry/>*/}

            <div className={"p-5 "}>
                {isCollection && category && <h1 className={'text-center'}>{category}</h1>}

                {/* Search and View Options */}
                <div className="row pt-2 details d-flex align-items-center justify-content-between">

                    <ViewToggle/>
                    <SearchPMInput/>
                </div>

                <Sorting/>
                <SearchPMResults/>

                {/* Sidebar Drawer for Mobile */}
                {/*{isSideBarOpen && (*/}
                {/*    <div className="mobile-sidebar-drawer">*/}
                {/*        <button*/}
                {/*            className="btn btn-close btn-outline-light end-0 me-3 mt-2 position-absolute z-1"*/}
                {/*            onClick={() => setIsSideBarOpen(false)}*/}
                {/*        />*/}
                {/*        <SearchPSideBar/>*/}
                {/*    </div>*/}
                {/*)}*/}
            </div>
        </>
    );
};

export default SearchPMain;
