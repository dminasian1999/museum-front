import {lazy, Suspense, useLayoutEffect, useRef} from "react";
import {Navigate, Route, Routes, useLocation} from "react-router-dom";
import {categories} from "../utils/constants";
import {useAppSelector} from "../app/hooks";
import NavHome from "./Paths/NavHome";
import NavCollections from "./Paths/NavCollections";
import NavContactUs from "./Paths/NavContactUs";
import NavAboutUs from "./Paths/NavAboutUs";
import PrivacyPolicy from "./PrivacyPolicy";
import TermsOfService from "./TermsOfService";
import Faqs from "./Faqs";
import ErrorPage from './ErrorPage';

const Login = lazy(() => import("./Guest/Login"));
const Register = lazy(() => import("./Guest/Register"));
const Account = lazy(() => import("./Profile/Account"));
const SearchPage = lazy(() => import("./Search/SearchPage"));
const PostPage = lazy(() => import("./Post/PostPage"));
const PostEdit = lazy(() => import("./Post/PostEdit"));

const pages: Record<string, [string, string]> = {
    "/": ["Mardigian Armenian Museum | Jerusalem", "Explore Armenian art and history at the Helen and Edward Mardigian Armenian Museum in Jerusalem’s Old City. Find opening hours, directions and the virtual tour."],
    "/events": ["Events and exhibitions", "Find exhibitions and events at the Armenian Museum in Jerusalem."],
    "/blog": ["Search the collection", "Search the museum blog by title, creator, category, material or date."],
    "/about": ["Our history", "Learn about the Armenian Convent, the museum and the history of Jerusalem’s Armenian community."],
    "/collections": ["Collections", "Browse Armenian manuscripts, jewellery, textiles, coins and more by collection."],
    "/contact": ["Plan your visit", "Find opening hours, directions and contact details for the museum in the Armenian Quarter."],
    "/faqs": ["Visitor questions", "Find answers about visiting, exploring online and creating an account."],
    "/terms": ["Terms of service", "Read the museum website’s terms of service."],
    "/privacy": ["Privacy policy", "Learn how your details are used when visiting or creating an account."],
    "/profile": ["My account", ""],
    "/login": ["Sign in", ""],
    "/register": ["Create an account", ""],
};

function pageInfo(pathname: string) {
    if (pages[pathname]) return pages[pathname];
    const category = categories.find(({cat}) => pathname === "/collections/" + encodeURIComponent(cat));
    if (category) return [category.cat, "Explore " + category.cat + " in the museum collection."];
    if (/^\/post\/edit(\/|$)/.test(pathname)) return ["Collection editor", ""];
    if (/^\/post\/[^/]+$/.test(pathname)) return ["Collection item", pages["/collections"][1]];
    return ["Page not found", ""];
}

export default function Main() {
    const token = useAppSelector(state => state.token);
    const {pathname, state, hash} = useLocation();
    const main = useRef<HTMLElement>(null);
    const firstLoad = useRef(true);
    const returnTo = typeof state?.from === "string" && /^\/post\/[\w-]+$/.test(state.from)
        ? state.from + "#comments" : "/profile";

    useLayoutEffect(() => {
        const [title, description] = pageInfo(pathname);
        document.title = pathname === "/" ? title : title + " | Mardigian Armenian Museum";
        document.querySelector('meta[name="description"]')?.setAttribute("content", description);
        const robots = document.createElement("meta");
        robots.name = "robots";
        robots.content = description ? "index, follow" : "noindex";
        document.head.appendChild(robots);
        return () => robots.remove();
    }, [pathname]);

    useLayoutEffect(() => {
        const initial = firstLoad.current;
        firstLoad.current = false;
        if (initial && !hash) return;
        const target = hash ? document.getElementById(hash.slice(1)) : null;
        if (target) {
            target.focus({preventScroll: true});
            target.scrollIntoView();
        } else {
            main.current?.focus({preventScroll: true});
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    return (
        <main id="main" ref={main} tabIndex={-1}>
            <Suspense fallback={<p className="wrap section" role="status">Loading…</p>}>
                <Routes>
                    <Route path="/" element={<NavHome/>}/>
                    <Route path="/home" element={<Navigate to="/" replace/>}/>
                    <Route path="/blog" element={<SearchPage/>}/>
                    <Route path="/collections" element={<NavCollections/>}/>
                    <Route path="/collections/:category" element={<SearchPage/>}/>
                    <Route path="/events" element={<SearchPage category={categories[0].cat} heading="Events and exhibitions"/>}/>
                    <Route path="/about" element={<NavAboutUs/>}/>
                    <Route path="/contact" element={<NavContactUs/>}/>
                    <Route path="/post/:id" element={<PostPage/>}/>
                    <Route path="/post/edit/:id?" element={<PostEdit/>}/>
                    <Route path="/login" element={token ? <Navigate replace to={returnTo}/> : <Login/>}/>
                    <Route path="/register" element={token ? <Navigate replace to={returnTo}/> : <Register/>}/>
                    <Route path="/profile" element={token ? <Account/> : <Navigate replace to="/login"/>}/>
                    <Route path="/privacy" element={<PrivacyPolicy/>}/>
                    <Route path="/terms" element={<TermsOfService/>}/>
                    <Route path="/faqs" element={<Faqs/>}/>
                    <Route path="*" element={<ErrorPage/>}/>
                </Routes>
            </Suspense>
        </main>
    );
}
