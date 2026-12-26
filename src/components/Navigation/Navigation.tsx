import {useEffect, useRef, useState} from "react";
import {NavLink, useLocation} from "react-router-dom";
import {Menu, X} from "lucide-react";
import {navItems} from "../../utils/constants";

export default function Navigation() {
    const [open, setOpen] = useState(false);
    const button = useRef<HTMLButtonElement>(null);
    const nav = useRef<HTMLElement>(null);
    const location = useLocation();

    useEffect(() => setOpen(false), [location]);
    useEffect(() => {
        if (!open) return;
        const closeOutside = (event: Event) => {
            if (!nav.current?.contains(event.target as Node)) setOpen(false);
        };
        const onEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
                button.current?.focus();
            }
        };
        document.addEventListener("keydown", onEscape);
        document.addEventListener("pointerdown", closeOutside);
        document.addEventListener("focusin", closeOutside);
        return () => {
            document.removeEventListener("keydown", onEscape);
            document.removeEventListener("pointerdown", closeOutside);
            document.removeEventListener("focusin", closeOutside);
        };
    }, [open]);

    return (
        <nav ref={nav} aria-label="Main">
            <button className="icon-button mobile-menu" ref={button} type="button" aria-expanded={open}
                    aria-controls="main-links" aria-label={open ? "Close navigation" : "Open navigation"}
                    onClick={() => setOpen(!open)}>
                {open ? <X/> : <Menu/>}
            </button>
            <div className="main-links" id="main-links" data-open={open}>
                {navItems.map(({route, title}) =>
                    <NavLink key={route} to={"/" + route} onClick={() => setOpen(false)}>{title}</NavLink>)}
            </div>
        </nav>
    );
}
