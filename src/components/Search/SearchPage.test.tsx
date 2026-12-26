import {fireEvent, render, screen, waitFor} from "@testing-library/react";
import {MemoryRouter, Route, Routes} from "react-router-dom";
import SearchPage from "./SearchPage";

const records = Array.from({length: 13}, (_, index) => ({
    id: String(index + 1),
    title: "Book " + (index + 1),
    category: "Books And Writings",
}));

function openSearch(path = "/blog") {
    render(
        <MemoryRouter initialEntries={[path]}>
            <Routes>
                <Route path="/blog" element={<SearchPage/>}/>
                <Route path="/collections/:category" element={<SearchPage/>}/>
                <Route path="/events" element={<SearchPage category="Events And Exhibitions"/>}/>
            </Routes>
        </MemoryRouter>
    );
}

afterEach(() => vi.unstubAllGlobals());

it("retains the category and all active filters when sorting and resets the page on a new search", async () => {
    const fetch = vi.fn().mockImplementation(async () => Response.json(records));
    vi.stubGlobal("fetch", fetch);
    openSearch("/collections/Books%20And%20Writings?page=2&title=Book");
    expect(await screen.findByText("Book 13")).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", {name: "Filters"}));
    fireEvent.change(screen.getByLabelText("Creator"), {target: {value: "  Artist  "}});
    fireEvent.click(screen.getByLabelText("Paper"));
    fireEvent.click(screen.getByRole("button", {name: "Apply filters"}));
    expect(await screen.findByText("Book 1")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Sort by"), {target: {value: "-dateCreated"}});
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(3));
    const [url, request] = fetch.mock.calls[2];
    expect(url).toMatch(/\/post\/search\/dateCreated\/false$/);
    expect(JSON.parse(request.body)).toEqual({
        category: "Books And Writings", title: "Book", materials: ["Paper"], creator: "Artist",
    });
    fireEvent.click(await screen.findByRole("button", {name: "Next"}));
    fireEvent.click(screen.getByRole("button", {name: "List"}));
    expect(await screen.findByText("Book 13")).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(3);
});

it("keeps the events category on retry and shows a distinct empty state", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(new Response(null, {status: 503}))
        .mockResolvedValueOnce(Response.json([]));
    vi.stubGlobal("fetch", fetch);
    openSearch("/events?category=Sculptures");
    expect(await screen.findByRole("alert")).toHaveTextContent("unavailable");
    fireEvent.click(screen.getByText("Try again"));
    expect(await screen.findByRole("status")).toHaveTextContent("No matching items");
    expect(JSON.parse(fetch.mock.calls[1][1].body)).toEqual({category: "Events And Exhibitions"});
});

it("rejects backwards dates and aborts in-flight requests when filters change", async () => {
    const fetch = vi.fn().mockReturnValueOnce(new Promise(() => {}))
        .mockResolvedValueOnce(Response.json([]));
    vi.stubGlobal("fetch", fetch);
    openSearch();
    fireEvent.click(screen.getByRole("button", {name: "Filters"}));
    fireEvent.change(screen.getByLabelText("From"), {target: {value: "2025-02-10"}});
    fireEvent.change(screen.getByLabelText("To"), {target: {value: "2025-02-09"}});
    fireEvent.click(screen.getByRole("button", {name: "Apply filters"}));
    expect(screen.getByRole("alert")).toHaveTextContent("end date");
    expect(fetch).toHaveBeenCalledTimes(1);
    fireEvent.change(screen.getByLabelText("To"), {target: {value: "2025-02-11"}});
    fireEvent.click(screen.getByRole("button", {name: "Apply filters"}));
    await waitFor(() => expect(fetch.mock.calls[0][1].signal.aborted).toBe(true));
    expect(JSON.parse(fetch.mock.calls[1][1].body)).toEqual({dateFrom: "2025-02-10", dateTo: "2025-02-11"});
});
