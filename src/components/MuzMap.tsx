import React from 'react';

const MuzMap = () => {
    return (
        <div className="position-relative overflow-hidden bg-dark" style={{height:500}}>
            <iframe
                src="https://my.matterport.com/show/?m=AcbGucPMBXK"
                className="w-100 h-100 border-0"
                frameBorder="0"
                allowFullScreen
                title="Museum Map"
            ></iframe>
        </div>
    );
};

export default MuzMap;
