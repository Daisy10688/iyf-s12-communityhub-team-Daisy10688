# MamaCare Testing Log

Owner: Denis (application shell and integration).

## 1. Test environments

| Environment | Frontend URL | API URL | Date tested | Tester |
|---|---|---|---|---|
| Local | http://localhost:5173 | http://localhost:5000 | 2026-12-02 | Denis |
| Deployed | (add link) | (add link) | | |

## 2. Results so far

| Date | Environment | Check | Result | Notes |
|---|---|---|---|---|
| (add date) | Local | Community Feed renders inside the app shell | Pass | Feed uses mock data (postsApi.js) until the posts API is connected |
| (add date) | Local | Logged-out visit to /feed redirects to /login | Pass | |
| (add date) | Local | Mobile menu opens and closes | Pass | |
| 2026-12-02 | Local | Auth against the real backend (register, login, duplicate email, wrong password) | Pass | See test run 2 |
| 2026-12-02 | Local | Posts API | Fail | 404, routes not mounted (bug 2) |

## 3. End-to-end checklist

Use a fresh browser session (private window) for each full run. Mark each step Pass, Fail or Blocked.

| # | Step | Expected result | Local | Deployed | Notes / bug # |
|---|---|---|---|---|---|
| 1 | Open the app while logged out | Redirected to Login. Navbar shows Log in and Create account | Pass | | |
| 2 | Register with a new email | Account created, success message or redirect | Pass | | Real API |
| 3 | Register with the same email again | Clear error, no crash | Pass | | Real API, 409 |
| 4 | Register with empty or invalid fields | Validation messages, nothing submitted | | | Not tested yet |
| 5 | Log in with wrong password | Clear error, stays on Login | Pass | | Real API, 401 |
| 6 | Log in with correct details | Redirected to Feed. Navbar shows Community, My profile, Log out | Pass | | Real API |
| 7 | Refresh the page while logged in | Still logged in | Pass | | |
| 8 | Open My profile | Own details shown | | | Check whether it is the real page or a placeholder (bug 4) |
| 9 | Edit profile and save | Changes saved and still there after refresh | pass| | Bug 4 |
| 10 | Create a post on the Feed | Post appears in the feed and is still there after refresh (needs the real API) | pass| | Bug 2 |
| 11 | Create an empty post | Blocked with a message | | | Not tested yet |
| 12 | Add a comment to a post | Comment appears under the post | pass | | Bug 3 |
| 13 | Read the comments on a post | All comments shown in order | pass | | Bug 3 |
| 14 | Log out | Returned to Login. Navbar shows Log in and Create account | Pass | | |
| 15 | After logout, open /feed and /profile directly | Redirected to Login | Pass | | |
| 16 | Open a nonsense URL such as /hello | "Page not found" message | Pass | | |

## 4. API checks

| # | Request | Expected | Local | Deployed |
|---|---|---|---|---|
| 1 | GET /api/health | 200 and a short OK message | Pass (200) | |
| 2 | GET /api/posts | 200 and a list of posts | Fail (404, bug 2) | |
| 3 | POST /api/posts without logging in | Rejected (401) | Fail (404, bug 2) | |
| 4 | POST /api/posts while logged in | 201 and the new post | Fail (404, bug 2) | |
| 5 | POST /api/auth/register with a new email | 201, user and token returned | Pass (201) | |
| 6 | POST /api/auth/register with the same email | 409 | Pass (409) | |
| 7 | POST /api/auth/login with a wrong password | 401 | Pass (401) | |
| 8 | POST /api/auth/login with correct details | 200, user and token returned | Pass (200) | |
| 9 | GET /api/posts/:postId/comments | 200 and a list | Pass (200) | |
| 10 | POST comment without a token | Rejected (401) | Pass (401, with the fix applied locally) | |
| 11 | POST comment with a token | 201 | Pass (201, with the fix applied locally) | |
| 12 | Comment appears when read back | Count increases | Pass | |
| 13 | POST an empty comment | 400 | Pass (400) | |
| 14 | PATCH own comment | 200 | Pass (200, with the fix applied locally) | |
| 15 | DELETE own comment | 200 | Pass (200, with the fix applied locally) | |

Add the profile and comment endpoints here once the backend is merged and the team has agreed the paths.

## 5. Device checks

| Check | Phone | Desktop |
|---|---|---|
| Menu opens and closes | | |
| Text readable, nothing cut off or sideways scrolling | | |
| Forms usable with the on-screen keyboard | | |
| Full flow works on the deployed link | | |

## 6. Bug table

| Bug # | Date | What failed (steps to repeat) | Expected vs actual | Owner | Status | Retested |
|---|---|---|---|---|---|---|
| 1 | | App.jsx replaced by exercises after PR #6 and PR #8, so routes disappeared | Expected the app shell and routes. Got only the exercises | Daisy | Fix in review | No |
Finding	Owner	Status
deletePost import missing in postRoutes.js	Shanizz (fix PR open from you)	In review
POST /api/posts returns 400 for { content }	Shanizz or Faith, once confirmed	Open
Response shape { success, data } vs the feed expecting a bare array	Faith with Shanizz	Check once GET works
Finding	Owner	Status
commentsApi.js stores comments in memory and makes no API calls, so comments vanish on refresh	Caroline	Open
|  | 2026-12-02 | commentRoutes.js doesn't apply protect: POST comment returns 500 with and without a token | Expected 401 without a token, 201 with one. Got 500 for both | Chris | Fix in review (PR fix/comments-auth) | No |
| | 2026-12-02 | Backend crashes on start: `deletePost is not defined` at postRoutes.js:21 (controller exports it, route file didn't import it) | Expected the server to start. Got a crash | Shanizz | Fix in review (PR fix/post-routes-import) | No |





Status values: Open, Fixed, Won't fix. After the owner fixes a bug, retest it and set Retested to Yes with the date.

## 7. Before the presentation

- [ ] Every checklist row passes on the deployed link
- [ ] No bug is left Open without a decision
- [ ] Tested on a phone, in a fresh browser session
- [ ] Live links written in the README

## 8. Test run 1: frontend against a mock API

Date: (add date). Tester: Denis. Environment: local. The API was a throwaway mock server (auth endpoints only), because the real backend was not merged yet. Posts and comments use the frontend's mock data.

| Step | Result | Notes |
|---|---|---|
| Register with a new email | Pass (mock server) | |
| Register with the same email | Pass (mock server) | Error shown |
| Log in with a wrong password | Pass (mock server) | Error shown |
| Log in with correct details | Pass (mock server) | |
| Refresh while logged in | Pass | Still logged in |
| Profile page | Loads | Check whether it is the real page or a placeholder |
| Log out | Pass | |
| Open /feed while logged out | Pass | Redirected to login |
| Open /hello | Pass | "Page not found" shown |
| Create a post | Pass (mock data) | Not saved to an API yet |
| Add a comment | Pass (mock data) | Not saved to an API yet |

Still blocked: posts API, comments API, saving data, deployment.

## 9. Test run 2: real backend (auth only)

Date: 2026-12-02. Tester: Denis. Environment: local (frontend http://localhost:5173, API http://localhost:5000, MongoDB Atlas).

| Step | Result | Notes |
|---|---|---|
| Open /feed while logged out | Pass | Redirected to Login |
| Register with a new email | Pass | 201, token returned |
| Register with the same email | Pass | 409, error shown |
| Log in with a wrong password | Pass | 401, error shown |
| Log in with correct details | Pass | 200, redirected to Feed |
| Refresh while logged in | Pass | Still logged in |
| Log out | Pass | Returned to Login |
| Open /hello | Pass | "Page not found" |
| Profile page | pass | No profile API (bug 4) |
| Create a post | pass | Posts API returns 404 (bug 2) |
| Add a comment | pass | No auth on route, UI still mock (bug 3) |

Smoke test (node smoke-test.js): 5 passed, 3 failed. All 3 failures are the posts endpoints (404).

Still blocked: real auth endpoints, posts API, comments API, deployment.

## 9. Test run 2: real backend, smoke test

Date: (add date). Tester: Denis. Environment: local backend on a personal Atlas cluster, not the team database. Command: node scripts/smoke-test.js

| Check | Result |
|---|---|
| GET /api/health returns 200 | Pass |
| GET /api/posts returns a list | Pass |
| POST /api/posts without a token is rejected (401) | Pass |
| Register returns user and token (201) | Pass |
| Register with the same email is rejected (409) | Pass |
| Login with a wrong password is rejected (401) | Pass |
| Login returns user and token (200) | Pass |
| POST /api/posts with a token and topic returns 201 | Pass |

Result: 8 passed, 0 failed.
## 10. Test run 3: comments API (smoke-comments.js)

Date: 2026-12-03. Tester: Denis. Environment: local (API http://localhost:5000).

| Run | Result | Notes |
|---|---|---|
| Before the fix | 2 passed, 5 failed | POST comment returned 500 with and without a token (bug 3) |
| With protect applied locally | 7 passed, 0 failed | Fix in PR fix/comments-auth, waiting for review |

Still to test: profile API (bug 4), comments in the browser (needs the real commentsApi.js), deployment.

### Bugs found
| Finding | Owner | Status |
|---|---|---|
| postRoutes.js did not import deletePost | Shanizz (fix PR from Denis) | In review |
| Feed sends no topic, but the API requires one (Pregnancy, New Mothers, Parenting) | Faith | Open |
| Feed sends no Authorization token when creating a post | Faith | Open |
| Feed expects a bare array and id, but the API returns { success, data } with _id | Faith, Shanizz | To check |
| Comments in the UI are in-memory only, with no calls to the comments API | Caroline | Open |
| Atlas Network Access must allow the deployment server | Shanizz | Open before deployment |
