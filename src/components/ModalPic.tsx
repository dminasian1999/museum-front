import {useEffect, useRef, useState} from "react";

interface Props {
    gallery: string[];
    active: number;
    title: string;
    close: () => void;
}

export default function ModalPic({gallery, active, title, close}: Props) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState(active);
    const [zoomed, setZoomed] = useState(false);
    useEffect(() => {
        const element = dialog.current!;
        element.showModal();
        return () => element.close();
    }, []);

    function step(offset: number) {
        setIndex(current => (current + offset + gallery.length) % gallery.length);
        setZoomed(false);
    }

    return (
        <dialog ref={dialog} className="catalog-preview" aria-label={title} onCancel={close}
                onKeyDown={event => {
                    if (event.key === "ArrowLeft") step(-1);
                    if (event.key === "ArrowRight") step(1);
                }}>
            <div className="catalog-controls">
                {gallery.length > 1 && (
                    <>
                        <button onClick={() => step(-1)} aria-label="Previous image">←</button>
                        <span aria-live="polite">{index + 1} / {gallery.length}</span>
                        <button onClick={() => step(1)} aria-label="Next image">→</button>
                    </>
                )}
                <button onClick={() => setZoomed(!zoomed)}>{zoomed ? "Fit" : "Zoom"}</button>
                <button onClick={close}>Close</button>
            </div>
            <div className="catalog-preview-image">
                <img className={zoomed ? "catalog-zoom" : ""} src={gallery[index]} alt={title} referrerPolicy="no-referrer"/>
            </div>
        </dialog>
    );
}
