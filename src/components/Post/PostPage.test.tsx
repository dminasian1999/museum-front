import {fireEvent, render, screen} from "@testing-library/react";
import {MemoryRouter, Route, Routes} from "react-router-dom";
import {Provider} from "react-redux";
import {store} from "../../app/store";
import {setSession, signOut} from "../../features/slices/userSlice";
import PostPage from "./PostPage";
import PostEdit from "./PostEdit";

const post = {
    id: "1", title: "Manuscript", category: "Books And Writings", description: "A manuscript.",
    comments: [
        {author: "First", message: "Hello", dateCreated: "2026-02-11T00:00:00"},
        {author: "Second", message: "Hello", dateCreated: "2026-03-11T00:00:00"},
    ],
};

function openPage(path: string, roles: string[]) {
    store.dispatch(setSession({
        profile: {login: "member@example.test", firstName: "Test", lastName: "User", roles},
        token: "test",
    }));
    render(
        <Provider store={store}>
            <MemoryRouter initialEntries={[path]}>
                <Routes>
                    <Route path="/post/edit/:id?" element={<PostEdit/>}/>
                    <Route path="/post/:id" element={<PostPage/>}/>
                    <Route path="/profile" element={<p>Profile</p>}/>
                </Routes>
            </MemoryRouter>
        </Provider>
    );
}

afterEach(() => {
    store.dispatch(signOut());
    vi.unstubAllGlobals();
});

it("uses the timestamp to disambiguate identical comments when moderating", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(Response.json(post))
        .mockResolvedValueOnce(Response.json({...post, comments: [post.comments[0]]}));
    vi.stubGlobal("fetch", fetch);
    vi.spyOn(window, "confirm").mockReturnValue(true);
    openPage("/post/1", ["MODERATOR"]);
    const buttons = await screen.findAllByText("Delete comment");
    fireEvent.click(buttons[0]);
    expect(await screen.findByText("Comment deleted.")).toBeInTheDocument();
    expect(JSON.parse(fetch.mock.calls[1][1].body)).toEqual({
        message: "Hello", dateCreated: post.comments[1].dateCreated,
    });
    expect(screen.queryByText("Second")).not.toBeInTheDocument();
});

it("preserves a comment draft on API failure and hides moderation actions for readers", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(Response.json(post))
        .mockResolvedValueOnce(new Response(null, {status: 401}));
    vi.stubGlobal("fetch", fetch);
    openPage("/post/1", ["USER"]);
    const draft = await screen.findByLabelText("Add a comment");
    expect(screen.queryByText("Delete comment")).not.toBeInTheDocument();
    fireEvent.change(draft, {target: {value: "  Lovely  "}});
    fireEvent.click(screen.getByText("Post comment"));
    expect(await screen.findByRole("alert")).toHaveTextContent("Sign in again");
    expect(draft).toHaveValue("  Lovely  ");
    expect(fetch.mock.calls[1][0]).toMatch(/\/comment\/member%40example.test$/);
    expect(JSON.parse(fetch.mock.calls[1][1].body)).toEqual({message: "Lovely"});
});

it("keeps the editor closed if an existing record fails to load", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, {status: 404})));
    openPage("/post/edit/1", ["MODERATOR"]);
    expect(await screen.findByRole("alert")).toHaveTextContent("could not be found");
    expect(screen.queryByText("Save post")).not.toBeInTheDocument();
});

it("preserves editable fields on a failed save and never sends comments or IDs in the body", async () => {
    const fetch = vi.fn().mockResolvedValueOnce(Response.json(post))
        .mockResolvedValueOnce(new Response(null, {status: 403}));
    vi.stubGlobal("fetch", fetch);
    openPage("/post/edit/1", ["ADMINISTRATOR"]);
    const title = await screen.findByLabelText("Title (required)");
    const gallery = screen.getByLabelText("Gallery");
    fireEvent.change(title, {target: {value: "Edited"}});
    fireEvent.change(gallery, {target: {value: "http://example.test/p.jpg"}});
    fireEvent.click(screen.getByText("Save post"));
    expect(await screen.findByRole("alert")).toHaveTextContent("HTTPS");
    expect(fetch).toHaveBeenCalledTimes(1);
    fireEvent.change(gallery, {target: {value: "https://example.test/p.jpg"}});
    fireEvent.click(screen.getByText("Save post"));
    expect(await screen.findByRole("alert")).toHaveTextContent("permission");
    expect(title).toHaveValue("Edited");
    const body = JSON.parse(fetch.mock.calls[1][1].body);
    expect(body).not.toHaveProperty("comments");
    expect(body).not.toHaveProperty("id");
    expect(body.gallery).toEqual(["https://example.test/p.jpg"]);
});
