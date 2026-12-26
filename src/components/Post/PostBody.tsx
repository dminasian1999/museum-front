import {useState} from "react";
import {Link} from "react-router-dom";
import type {PostT} from "../../utils/types";
import {itemDates, validImageUrl} from "./postHelpers";
import ModalPic from "../ModalPic";

function Gallery({images, title}: {images: string[], title: string}) {
    const [active, setActive] = useState(0);
    const [preview, setPreview] = useState(false);
    const [broken, setBroken] = useState<string[]>([]);
    const gallery = images.filter(src => validImageUrl(src) && !broken.includes(src));
    const index = Math.min(active, gallery.length - 1);
    if (!gallery.length) return null;
    return (
        <div className="catalog-gallery">
            <button className="catalog-featured" onClick={() => setPreview(true)} aria-label={`Enlarge ${title}`}>
                <img referrerPolicy="no-referrer" src={gallery[index]} alt={title}
                     onError={() => setBroken(old => [...old, gallery[index]])}/>
                <span>Enlarge</span>
            </button>
            {gallery.length > 1 && (
                <div className="catalog-thumbnails">
                    {gallery.map((src, i) => (
                        <button key={src} onClick={() => setActive(i)} aria-pressed={index === i}
                                aria-label={`Image ${i + 1} of ${gallery.length}`}>
                            <img src={src} referrerPolicy="no-referrer" loading="lazy" alt=""
                                 onError={() => setBroken(old => [...old, src])}/>
                        </button>
                    ))}
                </div>
            )}
            {preview && <ModalPic gallery={gallery} title={title} active={index} close={() => setPreview(false)}/>}
        </div>
    );
}

export default function PostBody({post}: {post: PostT}) {
    const title = post.title || "Untitled";
    const facts = [
        ["Creator", post.creator],
        ["Provenance", post.provenance],
        ["Shape", post.shape],
        ["Dimensions", post.dimensions],
        ["Materials", post.materials?.join(", ")],
        ["Century", post.century?.toString()],
    ];
    return (
        <div className="catalog-detail">
            <Gallery images={post.gallery ?? []} title={title}/>
            <div className="catalog-description">
                {post.category && (
                    <Link className="catalog-kicker" to={`/collections/${encodeURIComponent(post.category)}`}>
                        {post.category}
                    </Link>
                )}
                <h1>{title}</h1>
                <p className="catalog-dates">{itemDates(post)}</p>
                <p className="catalog-copy">{post.description}</p>
                <dl>
                    {facts.map(([label, value]) => value && (
                        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                    ))}
                </dl>
            </div>
        </div>
    );
}
