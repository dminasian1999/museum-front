import React, {useContext} from 'react';
import {MuzContext} from "../../utils/context";


const ViewToggle = () => {
    const {isGridView,setIsGridView ,isSideBarOpen,setIsSideBarOpen} = useContext(MuzContext);

    return (
        <div className="col-md-1 col-sm-1  ">
            <button
                className={`iconGrid btn btn-outline-primary fa ${
                    isGridView ? 'fa-list' : 'fa-th-large'
                }`}
                onClick={()=>setIsGridView(!isGridView)}
                aria-label="Toggle Grid/List View"
            />
        </div>
    );
};

export default ViewToggle;
