# EcoRoute Playwright Tests

Automated end-to-end tests for https://ecorouteai.com using Playwright and TypeScript.

## Setup
1. `npm install`
2. `npx playwright install chromium`
3. Create a `.env` file with `TEST_USERNAME` and `TEST_PASSWORD`
4. `npx playwright test`

## Test Case Matrix
| ID | Title | Module | Priority | Spec File |
|---|---|---|---|---|
| TC-01 | server error during login keeps the user on login | Error Handling | High | tests/e2e/auth/errors.spec.ts |
| TC-02 | login page shows the sign-in form | Login | High | tests/e2e/auth/login.spec.ts |
| TC-03 | fields are empty on first load | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-04 | password is masked while typing | Login | High | tests/e2e/auth/login.spec.ts |
| TC-05 | username field keeps the typed value | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-06 | remember me is unchecked by default | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-07 | remember me can be checked | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-08 | sign up link leaves the login page | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-09 | forgot password link leaves the login page | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-10 | empty submit stays on login | Login | High | tests/e2e/auth/login.spec.ts |
| TC-11 | username without password stays on login | Login | High | tests/e2e/auth/login.spec.ts |
| TC-12 | password without username stays on login | Login | High | tests/e2e/auth/login.spec.ts |
| TC-13 | unknown account cannot log in | Login | High | tests/e2e/auth/login.spec.ts |
| TC-14 | login form is usable on mobile | Login | Low | tests/e2e/auth/login.spec.ts |
| TC-15 | login form is usable on tablet | Login | Low | tests/e2e/auth/login.spec.ts |
| TC-16 | login form is usable on desktop | Login | Low | tests/e2e/auth/login.spec.ts |
| TC-17 | browser tab shows the login title | Login | Low | tests/e2e/auth/login.spec.ts |
| TC-18 | login page shows the EcoRoute brand name | Login | Low | tests/e2e/auth/login.spec.ts |
| TC-19 | login page explains what the app is for | Login | Low | tests/e2e/auth/login.spec.ts |
| TC-20 | remember me can be unchecked again | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-21 | reload clears a typed password | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-22 | back button returns from sign up to login | Login | Medium | tests/e2e/auth/login.spec.ts |
| TC-23 | pressing Enter with an unknown account stays on login | Login | High | tests/e2e/auth/login.spec.ts |
| TC-24 | sign up page shows its heading | Sign Up | Low | tests/e2e/auth/signup.spec.ts |
| TC-25 | sign up page shows the Full Name field | Sign Up | Low | tests/e2e/auth/signup.spec.ts |
| TC-26 | sign up page shows the Email Address field | Sign Up | Low | tests/e2e/auth/signup.spec.ts |
| TC-27 | sign up page shows the Confirm Password field | Sign Up | Low | tests/e2e/auth/signup.spec.ts |
| TC-28 | terms are unchecked by default | Sign Up | Medium | tests/e2e/auth/signup.spec.ts |
| TC-29 | new password is masked | Sign Up | High | tests/e2e/auth/signup.spec.ts |
| TC-30 | confirm password is masked | Sign Up | High | tests/e2e/auth/signup.spec.ts |
| TC-31 | email field accepts typed text | Sign Up | Medium | tests/e2e/auth/signup.spec.ts |
| TC-32 | pressing Enter on an empty form stays on sign up | Sign Up | Medium | tests/e2e/auth/signup.spec.ts |
| TC-33 | log in link returns to the login page | Sign Up | High | tests/e2e/auth/signup.spec.ts |
| TC-34 | valid login reaches collection area setup | Collection Areas | High | tests/e2e/routes/areas.spec.ts |
| TC-35 | no areas are selected at first | Collection Areas | Medium | tests/e2e/routes/areas.spec.ts |
| TC-36 | selecting one area updates the count | Collection Areas | Medium | tests/e2e/routes/areas.spec.ts |
| TC-37 | selecting two areas updates the count to 2 | Collection Areas | Medium | tests/e2e/routes/areas.spec.ts |
| TC-38 | clear removes every selection | Collection Areas | Medium | tests/e2e/routes/areas.spec.ts |
| TC-39 | continue is disabled with no areas | Collection Areas | High | tests/e2e/routes/areas.spec.ts |
| TC-40 | continue is enabled after selecting an area | Collection Areas | High | tests/e2e/routes/areas.spec.ts |
| TC-41 | search shows only the matching area | Collection Areas | Medium | tests/e2e/routes/areas.spec.ts |
| TC-42 | search with no match hides the areas | Collection Areas | Medium | tests/e2e/routes/areas.spec.ts |
| TC-43 | collection destination is displayed | Collection Areas | Low | tests/e2e/routes/areas.spec.ts |
| TC-44 | logout leaves the setup screen | Collection Areas | High | tests/e2e/routes/areas.spec.ts |
