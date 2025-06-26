import React from 'react';
import {APIProvider, Map, Marker} from "@vis.gl/react-google-maps";

const MuzLocation = () => {
    const mapStyles = {
        height: '400px',
        width: '80%',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        margin: '20px auto',
        border: '1px solid #ddd',
    };
    return (
        
        <APIProvider apiKey={"AIzaSyDWlTX_dCXtkpsd2ep1qpt2Myg5VQbCOeE"}>
            <Map
                style={mapStyles}
                defaultCenter={{lat: 31.773479, lng: 35.229051}}
                defaultZoom={17}
                gestureHandling="cooperative"  // Enable scroll + Ctrl only
                zoomControl={true}  // Enable zoom control
                fullscreenControl={true}  // Enable fullscreen control
                streetViewControl={true}  // Enable Street View control
                mapTypeControl={true}  // Enable map type control (Satellite/Map)
            >
                <Marker
                    position={{lat: 31.773479, lng: 35.229051}}
                    icon={{
                        url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
                    }}
                />
            </Map>
        </APIProvider>
    );
};

export default MuzLocation;
