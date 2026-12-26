# Mardigian Armenian Museum

The website uses React, TypeScript, Redux Toolkit, React Router and Vite. Use Node 24 LTS and npm. The minimum Node version is 22.13.

## Local setup

Start the Spring API on port 8090 with a disposable local MongoDB database. From this directory, run the following commands.

```sh
npm ci
cp .env.example .env.local
npm start
```

Open <http://localhost:3000>. Vite proxies `/museum` to `http://127.0.0.1:8090` in development and preview. The local environment file also keeps preview builds on that proxy. Without the file, development uses the proxy and production builds default to the existing Render API. Always check the API destination before testing account or content changes.

## Site map

| Location | Visitor journey |
| --- | --- |
| `/`, `/home`, `/#tour` | Plan a visit or start the virtual tour. Latest posts load as the section approaches the viewport. |
| `/about`, `/contact`, `/faqs`, `/privacy`, `/terms` | Read visitor information, get directions and open an email draft. |
| `/collections`, `/collections/:category`, `/events`, `/blog` | Browse categories, exhibitions or the full catalog. Filters and sorting are stored in the URL. |
| `/post/:id` | View an item and its gallery. Signed-in visitors can comment. |
| `/register`, `/login`, `/profile` | Create an account, sign in, edit a profile or change the password. |
| `/profile?view=posts`, `/post/edit`, `/post/edit/:id` | Moderators and administrators manage posts. Use one HTTPS image URL per line. |
| `/profile?view=members` | Administrators manage members and moderator access. |

## Checks

```sh
npm run lint
npm run build
npm test
npx playwright install chromium
npm run test:e2e
npm audit
```

The build runs `npm run typecheck` before writing `build/`. Run `npm run preview` after a build to check the output locally. Stop the dev server first because both use port 3000.

Playwright starts its own production build on port 3191. It intercepts API requests and blocks external requests. Tests cover desktop and touch layouts, keyboard navigation, accessibility with axe, search, retry and returning to comments after sign-in. Set `CHROMIUM_PATH` to use a system Chromium executable instead of installing a browser.

## Deployment

1. Use Vercel's Vite preset with Node 24, `npm ci`, `npm run build` and output directory `build`. The rewrites in `vercel.json` serve nested routes on refresh. For Docker, pass `--build-arg VITE_API_URL=https://api.example.org/museum` when building. The nginx image serves static files on port 80.
2. Set `VITE_API_URL` at build time to the public HTTPS API root including `/museum`. Only the local Vite servers provide a proxy. Values prefixed with `VITE_` are public. Never include secrets. Configure the API to allow the exact website and staging origins. Rebuild after an API URL change.
3. Coordinate the API rollout. Account calls use `/account` and the catalog uses `/blog` under the API root. Password changes send `newPassword` in JSON. Comment removal sends both `message` and the original `dateCreated`. The homepage search uses `?limit=3`. The browser holds HTTP Basic credentials in memory and a reload ends the session. Use HTTPS for every deployed environment.
4. Confirm contact details and hours in `src/utils/constants.ts`, the fallback address and sharing image in `index.html`, and the visitor policy text before launch. The contact form opens the visitor's email app. There is no mail delivery, newsletter, password recovery or image upload service.
5. Check direct navigation to a collection, search results, a post and sign-in on staging. Verify the map and tour on the deployed domain, including any content security policies set by the host.
