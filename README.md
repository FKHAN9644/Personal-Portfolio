# My Portfolio

Welcome to my personal portfolio website. This website showcases my projects, skills, and experiences.

## About

This is a personal portfolio website built with React. It includes sections for About Me, Projects, Resume, and Contact. The website is designed to be responsive and includes a hamburger menu for mobile devices.

## Features

- Home page with a brief introduction.
- About Me page with detailed information.
- Projects page showcasing my work.
- Resume page with my professional experiences.
- Contact page with a form to reach out to me.
- Responsive design with a hamburger menu for mobile devices.

## Design
- The favicon and art assets were designed by me personally. 
- Logos are of their respected rights holders (LinkedIn and GitHub are trademarks owned by Microsoft Corp.)

### Prerequisites

- Node.js 22.12 or newer, and npm.

### Setup

1. `npm ci`
2. Copy `.env.example` to `.env` and add the EmailJS IDs.
3. `npm start` runs the site locally. `npm test` runs the tests.
4. `npm run deploy` builds the site and publishes it to the `gh-pages` branch.

The content security policy is in `vite.config.js`. Any new third-party service must be allowed there and listed in `src/Components/Privacy.jsx`.

## License

All rights reserved. See [LICENSE](LICENSE).
