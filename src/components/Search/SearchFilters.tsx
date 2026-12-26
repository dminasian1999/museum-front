import {Search, SlidersHorizontal} from "lucide-react";
import {useState} from "react";
import type {FormEvent} from "react";
import {categories} from "../../utils/constants";
import Materials from "../Post/Materials";
import type {QueryT} from "../../utils/types";

interface Props {
    query: QueryT;
    fixedCategory?: string;
    onSearch: (params: URLSearchParams) => void;
}

export default function SearchFilters({query, fixedCategory, onSearch}: Props) {
    const [error, setError] = useState("");
    const filters = [
        !fixedCategory && query.category, query.creator, query.provenance,
        query.dateFrom, query.dateTo, ...(query.materials ?? []),
    ].filter(Boolean);
    const [expanded, setExpanded] = useState(false);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const params = new URLSearchParams();
        new FormData(event.currentTarget).forEach((value, key) => {
            if (typeof value === "string" && value.trim()) params.append(key, value.trim());
        });
        const start = params.get("dateFrom");
        const end = params.get("dateTo");
        if (start && end && start > end) {
            setExpanded(true);
            setError("Choose an end date on or after the start date.");
            return;
        }
        setError("");
        onSearch(params);
    }

    return (
        <form className="catalog-filters" role="search" onSubmit={submit}>
            <div className="catalog-bar">
                <input type="search" name="title" placeholder="Search by title" aria-label="Search by title"
                       maxLength={250} defaultValue={query.title}/>
                <button type="submit" className="catalog-primary"><Search size={17}/>Search</button>
                <button type="button" aria-expanded={expanded} aria-controls="catalog-more"
                        onClick={() => setExpanded(open => !open)}>
                    <SlidersHorizontal size={17}/>{expanded ? "Hide filters" : "Filters"}{filters.length > 0 && ` (${filters.length})`}
                </button>
            </div>
            <div id="catalog-more" hidden={!expanded}>
                <div className="catalog-fields">
                    {!fixedCategory && (
                        <label>Category
                            <select name="category" defaultValue={query.category}>
                                <option value="">All categories</option>
                                {categories.map(({cat}) => <option key={cat}>{cat}</option>)}
                            </select>
                        </label>
                    )}
                    <label>Creator<input name="creator" maxLength={250} defaultValue={query.creator}/></label>
                    <label>Provenance<input name="provenance" maxLength={250} defaultValue={query.provenance}/></label>
                    <label>From<input name="dateFrom" type="date" defaultValue={query.dateFrom}/></label>
                    <label>To<input name="dateTo" type="date" defaultValue={query.dateTo}/></label>
                </div>
                <Materials selected={query.materials}/>
                <button type="submit" className="catalog-primary">Apply filters</button>
                <button type="button" onClick={event => {
                    event.currentTarget.form?.reset();
                    setError("");
                    onSearch(new URLSearchParams());
                }}>Reset</button>
            </div>
            {error && <p role="alert">{error}</p>}
        </form>
    );
}
