import {useEffect, useRef, useState} from "react";
import {Grid2X2, List} from "lucide-react";
import {Link, useParams, useSearchParams} from "react-router-dom";
import {searchPost} from "../../features/api/postActions";
import {allMaterials} from "../../utils/constants";
import type {PostT, QueryT} from "../../utils/types";
import PostCard from "../Post/PostCard";
import SearchFilters from "./SearchFilters";
import "../catalog.css";

const pageSize = 12;
const orders = [
    {key: "title", field: "title", asc: true, label: "Title A–Z"},
    {key: "-title", field: "title", asc: false, label: "Title Z–A"},
    {key: "-dateCreated", field: "dateCreated", asc: false, label: "Recently added"},
    {key: "-dateFrom", field: "dateFrom", asc: false, label: "Latest date"},
    {key: "dateFrom", field: "dateFrom", asc: true, label: "Earliest date"},
];

function readFilters(params: URLSearchParams, category?: string): QueryT {
    const query: QueryT = {};
    for (const name of ["title", "category", "dateFrom", "dateTo", "creator", "provenance"] as const) {
        const value = params.get(name)?.trim();
        if (value) query[name] = value;
    }
    if (category) query.category = category;
    const materials = params.getAll("materials").filter(value => allMaterials.includes(value));
    if (materials.length) query.materials = materials;
    return query;
}

interface PageProps {
    category?: string;
    heading?: string;
}

export default function SearchPage({category, heading}: PageProps) {
    const route = useParams();
    const fixedCategory = category || route.category;
    const results = useRef<HTMLDivElement>(null);
    const [params, setParams] = useSearchParams();
    const order = orders.find(option => option.key === params.get("sort")) || orders[category ? 3 : 0];
    const list = params.get("view") === "list";
    const query = readFilters(params, fixedCategory);
    const hasFilters = Object.keys(query).some(key => key !== "category" || !fixedCategory);
    // Page and layout changes reuse existing results. Only changes to the request refetch.
    const requestKey = JSON.stringify(query);

    function focusResults() {
        results.current?.focus({preventScroll: true});
        results.current?.scrollIntoView?.({block: "start"});
    }

    function change(key: string, value: string) {
        if (key === "page") focusResults();
        const next = new URLSearchParams(params);
        if (key === "sort") next.delete("page");
        if (value) next.set(key, value);
        else next.delete(key);
        setParams(next);
    }

    function search(next: URLSearchParams) {
        if (list) next.set("view", "list");
        if (params.has("sort")) next.set("sort", order.key);
        focusResults();
        setParams(next);
    }

    return (
        <section className="catalog">
            {route.category && <Link className="catalog-back" to="/collections">← All collections</Link>}
            <h1>{heading || fixedCategory || "Search the collection"}</h1>
            <SearchFilters key={requestKey} query={query} fixedCategory={fixedCategory} onSearch={search}/>
            <div className="catalog-toolbar">
                <label>Sort by
                    <select value={order.key} onChange={event => change("sort", event.target.value)}>
                        {orders.map(({key, label}) => <option key={key} value={key}>{label}</option>)}
                    </select>
                </label>
                <div role="group" aria-label="Results layout">
                    <button aria-pressed={!list} onClick={() => change("view", "")}><Grid2X2 size={17}/>Grid</button>
                    <button aria-pressed={list} onClick={() => change("view", "list")}><List size={17}/>List</button>
                </div>
                {hasFilters && <button className="catalog-clear" onClick={() => search(new URLSearchParams())}>
                    Clear search
                </button>}
            </div>
            <div ref={results} tabIndex={-1} className="catalog-results">
                <Results key={order.key + requestKey} request={requestKey} order={order} list={list}
                         requestedPage={Number(params.get("page"))} onPage={page => change("page", String(page))}/>
            </div>
        </section>
    );
}

interface ResultProps {
    request: string;
    order: typeof orders[number];
    list: boolean;
    requestedPage: number;
    onPage: (page: number) => void;
}

function Results({request, order, list, requestedPage, onPage}: ResultProps) {
    const [items, setItems] = useState<PostT[]>();
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        searchPost(order.field, order.asc, JSON.parse(request), controller.signal)
            .then(posts => { if (!controller.signal.aborted) setItems(posts); })
            .catch(error => { if (!controller.signal.aborted) setError(error.message); });
        return () => controller.abort();
    }, [order, request, attempt]);

    if (error) return (
        <div role="alert">
            {error} <button onClick={() => { setError(""); setAttempt(n => n + 1); }}>Try again</button>
        </div>
    );
    if (!items) return <p role="status">Loading results…</p>;
    if (!items.length) return (
        <p role="status">No matching items. Try another search or <Link to="/collections">browse collections</Link>.</p>
    );
    const pages = Math.ceil(items.length / pageSize);
    const page = Number.isInteger(requestedPage) ? Math.max(1, Math.min(pages, requestedPage)) : 1;
    const start = (page - 1) * pageSize;

    return (
        <>
            <p role="status" className="catalog-count">
                {items.length} {items.length === 1 ? "result" : "results"}
                {pages > 1 && ` · Page ${page} of ${pages}`}
            </p>
            <div className={list ? "catalog-list" : "catalog-grid"}>
                {items.slice(start, start + pageSize).map(post => <PostCard post={post} key={post.id}/>)}
            </div>
            {pages > 1 && (
                <nav aria-label="Result pages" className="catalog-pages">
                    <button disabled={page === 1} onClick={() => onPage(page - 1)}>Previous</button>
                    <span>{page} / {pages}</span>
                    <button disabled={page === pages} onClick={() => onPage(page + 1)}>Next</button>
                </nav>
            )}
        </>
    );
}
