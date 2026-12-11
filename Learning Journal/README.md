# My Learning Journal

I built this responsive blog as a Scrimba solo project to practice turning a Figma design into a working website. It has a home page with a featured post and blog cards, a full article page, and an About Me page.

## Features

- Mobile-first layout with a single column on small screens and a three-column blog grid on wider screens.
- Shared navigation, footer, and blog-card styling across the three pages.
- A **View More** button on the home page that reveals the remaining posts.

## Tech Used

- **HTML5** for page structure, navigation, articles, and images.
- **CSS3** for styling, Flexbox, Grid, and responsive media queries.
- **Vanilla JavaScript** for the View More button.
- **Vite** and **npm** for running the project locally.
- **Figma** as the design reference.

## Project Structure

```text
Learning Journal/
├── index.html       # Home page with the featured post and blog cards
├── blog.html        # Full featured article and recent posts
├── about.html       # Profile, introduction, and recent posts
├── index.js         # View More interaction
├── css/
│   └── style.css    # Shared styles and responsive layout rules
├── images/         # Logo, avatar, hero image, and blog images
├── package.json     # Dependencies and npm scripts
├── vite.config.js   # Vite configuration
└── README.md
```

## What I Learned

- How to build the mobile layout first and use a `min-width` media query to adjust it for desktop.
- How to use CSS Grid for aligned blog cards and `grid-column: 1 / -1` to place View More across the full grid.
- How to use Flexbox to align the logo and navigation and place my avatar beside the introduction on desktop.
- How to use shared CSS classes across pages and scope selectors to individual sections when their layouts differ.
- How to use `object-fit: cover` and `border-radius` to crop a photo into a circular avatar.
- How to use `querySelectorAll()`, a `for...of` loop, and a click listener to reveal hidden posts.

## Run Locally

With Node.js and npm installed, run these commands from the project folder.

```bash
npm install
npm start
```

Open the local URL printed by Vite.

## Credits

Built as part of [Scrimba](https://scrimba.com/)'s responsive design coursework.
