# GitHub User Finder — Starter

Starter project for **Community Bootcamp — JavaScript 2: DOM, Events, Async & Fetch**.

A simple app where users can search for a GitHub username and view their profile.

## What's included

- `index.html` — page structure (search form, theme toggle, header)
- `style.css` — full styling for the app (dark/light theme, search form, profile card, status message)

## Your task

Create a `script.js` file, link it in `index.html`, and use JavaScript to:

1. **DOM** — select elements and render the user profile card dynamically
2. **Events** — handle the form submit and theme toggle button
3. **Async / Fetch** — call the GitHub API:
   `https://api.github.com/users/{username}`
4. Show a loading message, a "User not found" error, or the user's profile
   (avatar, name, bio, followers, following, public repos, profile link)

## Hints

- Form: `#searchForm`, input: `#username`
- Theme toggle: `#themeToggle` (toggles the `light-theme` class on `<body>`)
- Status message: `#status`
- Profile card markup uses the `.user-card` class and an `<img>`, `<h2>`, `<p>`, and `<a>` inside it.
