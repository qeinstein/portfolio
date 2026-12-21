# Agent instructions

## Every page uses the main page's design

The home page (`src/pages/home-page.tsx`, styled in `src/styles.css`) is the design reference for the whole site. Every other page, including notes, the 404 page and anything added later, must use exactly the same design, with no discrepancies: fonts, font sizes and weights, font colors, backgrounds, links, spacing, content width, borders, header, footer, light and dark themes, and mobile layout.

- Reuse the home page's existing classes and CSS variables. If a new element needs a style the home page already has, add its selector to that existing rule instead of copying the values.
- Do not add new colors, fonts, text sizes, or boxed and tinted treatments for a single page.
- If a page needs something the home page doesn't have, such as a table, build it from the same variables, text sizes and thin divider lines.
- Before finishing any UI change, compare the page with the home page in light and dark mode, on desktop and mobile.
