# Repository

Playwright tests are run by the GitHub Actions workflow defined in `.github/workflows/playwright.yml`.

Replace `<OWNER>/<REPO>` in the badge below with your repository path to show CI status:

[![Playwright Tests](https://github.com/<OWNER>/<REPO>/actions/workflows/playwright.yml/badge.svg)](https://github.com/<OWNER>/<REPO>/actions/workflows/playwright.yml)

Notes:
- CI uploads the Playwright HTML report as an artifact named `playwright-report`.
- The `playground-app` folder contains a minimal app and tests you can run locally.
