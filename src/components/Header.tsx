import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {Moon, Search, Sun} from "lucide-react";
import {logoBrand} from "../utils/constants";
import Navigation from "./Navigation/Navigation";
import UserMenu from "./Navigation/UserMenu";

function ThemeButton() {
    const [dark, setDark] = useState(() => {
        try { return localStorage.getItem("museum-theme") === "dark"; }
        catch { return false; }
    });
    useEffect(() => {
        const theme = dark ? "dark" : "light";
        document.documentElement.dataset.bsTheme = theme;
        try { localStorage.setItem("museum-theme", theme); }
        catch { /* Browsing without storage is supported. */ }
    }, [dark]);
    return <button type="button" className="icon-button" onClick={() => setDark(!dark)}
                   aria-label={dark ? "Use light mode" : "Use dark mode"}>
        {dark ? <Sun size={20}/> : <Moon size={20}/>}
    </button>;
}

export default function Header() {
    return (
        <header className="masthead" id="top">
            <div className="wrap masthead-inner">
                <Link to="/" className="brand">
                    <img src={logoBrand} alt="Mardigian Armenian Museum home" width="131" height="50"/>
                </Link>
                <Navigation/>
                <div className="tools">
                    <Link className="icon-button" to="/blog" aria-label="Search the collection"><Search size={22}/></Link>
                    <ThemeButton/>
                    <UserMenu/>
                </div>
            </div>
        </header>
    );
}
