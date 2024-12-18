import React, {useState} from 'react';
import {useLocation} from "react-router-dom";
import ModalPic from "./ModalPic";


interface Props {
    gallery: string []
}

const Gallery = ({gallery}:Props) => {
    const [showModal, setShowModal] = useState(false);
    const [active, setActive] = useState("");

    const isHomesPage = useLocation().pathname === '/home';

    const perCol = Math.ceil(gallery!.length / 3);

    const col1 = gallery.slice(0, perCol);
    const col2 = gallery.slice(perCol, perCol * 2);
    const col3 = gallery.slice(perCol * 2);


    return (
        <>
            <div className={"d-flex justify-content-center align-items-center bg-scroll"}>
                <div className="column zoomable w-25 d-flex flex-wrap">
                    {col1.slice(0, isHomesPage ? 2 : col1.length).map(i => (
                        <div className={"overflow-hidden  m-3 shadow-lg"} style={{maxHeight: `${Math.random() > 0.5 ? '150px' : '400px'}`}}>
                            <button className={"border-0 p-0"}>
                                <img className={`w-100`} src={i} alt={"pic"}
                                     onClick={() =>{setShowModal(true); setActive(i!)} } />
                            </button>
                        </div>))}
                </div>
                <div className="column zoomable w-25  pt-5 d-flex flex-wrap">
                    {col2.slice(0, isHomesPage ? 2 : col2.length).map(i => (
                        <div className={"overflow-hidden  m-3 shadow-lg"} style={{maxHeight: `${Math.random() > 0.5 ? '150px' : '400px'}`}}>
                            <button className={"border-0 p-0"}>
                                <img className={`w-100`} src={`${i}`} alt={"pic"}
                                     onClick={() =>{setShowModal(true); setActive(i!)} } />
                            </button>

                        </div>))}
                </div>
                <div className="column zoomable w-25 d-flex flex-wrap">
                    {col3.slice(0, isHomesPage ? 2 : col3.length).map(i => (
                        <div className={"overflow-hidden  m-3 shadow-lg"} style={{maxHeight: `${Math.random() > 0.5 ? '150px' : '400px'}`}}>
                            <button className={"border-0 p-0"}>
                                <img className={`w-100 `} src={i} alt={"pic"}
                                     onClick={() =>{setShowModal(true); setActive(i!)} } />
                            </button>
                        </div>))}
                </div>
            </div>
            {showModal &&
                <ModalPic gallery={gallery} active={active} close={() => setShowModal(false)}/>
            }
        </>
    );
};

export default Gallery;
