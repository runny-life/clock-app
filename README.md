# Frontend Mentor - Clock app solution

This is my solution to the [Clock app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/clock-app).
Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running the project locally](#running-the-project-locally)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- View the current time and location information based on their IP address
- View additional information about the date and time in the expanded state
- Be shown the correct greeting and background image based on the time of day they're visiting the site
- Generate random programming quotes by clicking the refresh icon near the quote

### Screenshot

![Screenshot project clock app](./screenshot.png)

### Links

- Solution URL: [https://github.com/runny-life/clock-app](https://github.com/runny-life/clock-app)
- Live Site URL: [https://runny-life.github.io/clock-app/](https://runny-life.github.io/clock-app/)

## My process

### Built with

- Semantic HTML5 markup
- SCSS Modules with custom functions (`rem()`, `fluid()`) and mixins
- Mobile-first workflow with fluid typography and spacing
- [React](https://react.dev) 19 with custom hooks
- [Vite](https://vite.dev)
- [Luxon](https://moment.github.io/luxon/) for time zone calculations
- [ipbase](https://ipbase.com) for IP geolocation and time zone
- [API Ninjas](https://api-ninjas.com) for random quotes
- ESLint, Prettier, Husky and lint-staged

### Running the project locally

```bash
git clone https://github.com/runny-life/clock-app.git
cd clock-app
npm install
cp .env.example .env.local   # add your API keys
npm run dev
```

Environment variables:

- `VITE_IPBASE_API_KEY` - ipbase API key
- `VITE_API_NINJAS_KEY` - API Ninjas key

Variables prefixed with `VITE_` end up in the browser bundle, so restrict the keys by domain in the providers'
dashboards.

Other scripts: `npm run build`, `npm run lint`, `npm run format:check`.

### What I learned

- **Custom hooks.** Moving the quote and location loading out of `App` into `useQuote` and `useGeoLocation` made the
  component much easier to read. Each hook owns its state, so sharing a hook shares code, not data.
- **Derived values are not state.** Whether it is night is computed from the current hour on every render instead of
  being stored in `useState`, so there is no second copy of the data to keep in sync.
- **Time zones.** The built-in `Date` only knows the browser's time zone, so the hour, the day of the year and the week
  number would have been wrong for a location in another zone. Luxon returns every value for the location's time zone
  from a single object.
- **Theming with a data attribute.** `data-night` on the `<html>` element switches the background and the info panel
  styles in CSS, with no extra class juggling in React.
- **Environment variables.** API keys live in `.env.local` and are read through `import.meta.env`, not hardcoded in the
  source.
- **Accessibility.** `aria-expanded` on the toggle button, `role="alert"` for error messages, a `<time>` element with
  `dateTime`, and `prefers-reduced-motion` support.

### Continued development

- Cancel in-flight requests with `AbortController`
- Keep the previous quote on screen while a new one loads, to avoid layout shift
- Animate the expanding info panel
- Add tests for the time-of-day logic

## Author

- Frontend Mentor - [@runny-life](https://www.frontendmentor.io/profile/runny-life)
- GitHub - [@runny-life](https://github.com/runny-life)
