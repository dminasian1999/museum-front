import {expect, test, type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const book = {
    id: "book-1", category: "Books And Writings", title: "Gospel book",
    description: "Illustrated manuscript", gallery: [], comments: [], materials: ["Paper"]
};

async function checkLayout(page: Page) {
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    const report = await new AxeBuilder({page}).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(report.violations.map(({id, nodes}) => ({id, targets: nodes.map(node => node.target)}))).toEqual([]);
}

test.beforeEach(async ({page}) => {
    // Never submit test data to an external API, mail client or third-party embed.
    await page.route("**/*", async route => {
        const url = new URL(route.request().url());
        if (url.host !== "127.0.0.1:3191") return route.abort();
        if (url.pathname.startsWith("/museum/")) return route.fulfill({status: 503});
        return route.continue();
    });
});

test("visitors can navigate and reach the hours and directions without an API", async ({page, isMobile}) => {
    await page.goto("/");
    await expect(page.getByRole("heading", {level: 1})).toContainText("Armenian Museum");
    await checkLayout(page);
    if (isMobile) {
        const trigger = page.getByRole("button", {name: "Open navigation"});
        await trigger.click();
        await page.getByRole("navigation", {name: "Main"}).getByText("Events").focus();
        await page.keyboard.press("Escape");
        await expect(trigger).toBeFocused();
    }
    await page.getByRole("button", {name: "Next photograph"}).click();
    await expect(page.getByAltText(/illuminated manuscript/)).toBeVisible();
    await page.getByRole("main").getByText("Plan your visit").click();
    await expect(page.getByRole("link", {name: "Get directions on Google Maps"})).toHaveAttribute("href", /maps\/dir/);
    await page.getByRole("button", {name: "Open email draft"}).click();
    await expect(page.getByLabel("Subject")).toBeFocused();
    await page.getByRole("button", {name: "Use dark mode"}).click();
    await expect(page.getByRole("button", {name: "Use light mode"})).toBeVisible();
    await checkLayout(page);
});

test("unavailable category → retry → detail → return to results → clear empty search", async ({page}) => {
    let working = false;
    await page.route("**/museum/blog/post/search/**", route => {
        const {category, title} = route.request().postDataJSON();
        expect(category).toBe(book.category);
        return !working ? route.fulfill({status: 503}) : route.fulfill({json: title ? [] : [book]});
    });
    await page.route("**/museum/blog/post/book-1", route => route.fulfill({json: book}));
    await page.goto("/collections");
    await page.getByText("Books and Writings", {exact: true}).click();
    await expect(page.getByRole("alert")).toContainText("unavailable");
    working = true;
    await page.getByRole("button", {name: "Try again"}).click();
    await expect(page.getByRole("heading", {name: book.title, exact: true})).toBeVisible();
    await checkLayout(page);
    await page.getByRole("button", {name: "List"}).click();
    await page.getByRole("heading", {name: book.title, exact: true}).click();
    await expect(page.getByRole("heading", {level: 1})).toHaveText(book.title);
    await page.getByText("Back to results", {exact: false}).click();
    await expect(page.getByRole("button", {name: "List"})).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("searchbox").fill("No such book");
    await page.getByRole("button", {name: "Search", exact: true}).click();
    await expect(page.getByRole("status")).toContainText("No matching items");
    await page.getByText("Clear search").click();
    await expect(page.getByRole("heading", {name: book.title, exact: true})).toBeVisible();
});

test("a sign-in failure keeps the comment destination and supports retry", async ({page}) => {
    let working = false;
    await page.route("**/museum/blog/post/book-1", route => route.fulfill({json: book}));
    await page.route("**/museum/account/login", route => working
        ? route.fulfill({json: {login: "reader@example.org", firstName: "Test", lastName: "Reader", roles: ["USER"]}})
        : route.fulfill({status: 401}));
    await page.goto("/post/book-1");
    await page.getByRole("main").getByText("Sign in").click();
    await page.getByLabel("Email or username").fill("reader@example.org");
    await page.getByLabel("Password", {exact: true}).fill("Test-password");
    const signIn = page.getByRole("button", {name: "Sign in", exact: true});
    await signIn.click();
    await expect(page.getByRole("alert")).toContainText("Incorrect");
    await checkLayout(page);
    working = true;
    await signIn.click();
    await expect(page.getByLabel("Add a comment")).toBeVisible();
    await expect(page).toHaveURL(/\/post\/book-1#comments$/);
    await page.reload();
    await expect(page.getByRole("main").getByText("Sign in")).toBeVisible();
});
