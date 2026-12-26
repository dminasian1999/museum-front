import {fireEvent, render, screen, waitFor} from "@testing-library/react";
import {Provider} from "react-redux";
import {MemoryRouter} from "react-router-dom";
import {store} from "./app/store";
import {draftLink} from "./components/Paths/NavContactUs";
import {visit} from "./utils/constants";
import App from "./App";

function visitPage(path: string) {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<MemoryRouter initialEntries={[path]}><Provider store={store}><App/></Provider></MemoryRouter>);
}

afterEach(() => vi.unstubAllGlobals());

it("loads only the latest three posts when their section approaches the viewport", async () => {
    let intersect!: (entries: {isIntersecting: boolean}[]) => void;
    vi.stubGlobal("IntersectionObserver", class {
        constructor(callback: typeof intersect) { intersect = callback; }
        observe() {}
        disconnect() {}
    });
    const fetch = vi.fn().mockResolvedValue(Response.json([]));
    vi.stubGlobal("fetch", fetch);
    visitPage("/");
    expect(fetch).not.toHaveBeenCalled();
    expect(screen.getByText("Plan your visit", {selector: ".action"})).toHaveAttribute("href", "/contact");
    intersect([{isIntersecting: true}]);
    expect(await screen.findByText(/There are no posts/)).toBeVisible();
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0]).toMatch(/dateCreated\/false\?limit=3$/);
});

it("keeps Events scoped even without a category URL parameter", async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json([]));
    vi.stubGlobal("fetch", fetch);
    visitPage("/events");
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({category: "Events And Exhibitions"});
    expect(await screen.findByText(/No matching items/)).toBeVisible();
    expect(document.title).toContain("Events and exhibitions");
});

it("rejects blank drafts and URL-encodes the subject and message independently", () => {
    visitPage("/contact");
    fireEvent.change(screen.getByLabelText("Subject"), {target: {value: "    "}});
    fireEvent.change(screen.getByLabelText("Message"), {target: {value: "Hello"}});
    fireEvent.click(screen.getByText("Open email draft"));
    expect(screen.getByRole("status")).toHaveTextContent("Enter both");
    const link = new URL(draftLink("Maps & hours?", "First line\nSecond line #2"));
    expect(link.pathname).toBe(visit.email);
    expect(link.searchParams.get("subject")).toEqual("Maps & hours?");
    expect(link.searchParams.get("body")).toEqual("First line\nSecond line #2");
});

it("provides a way home for an unknown link without fetching the catalog", () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    visitPage("/missing");
    expect(screen.getByRole("heading", {level: 1})).toHaveTextContent("Page not found");
    expect(screen.getByText("Back to home")).toHaveAttribute("href", "/");
    expect(fetch).not.toHaveBeenCalled();
});
