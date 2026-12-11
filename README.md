# CoffeeWeb Astro + WordPress

CoffeeWeb is a multilingual-ready Spanish coffee shop website built with Astro and a WordPress REST API headless backend.

The frontend renders WordPress pages, posts, categories, product information, gallery images, and form fields while preserving Astro's server-side rendering and static-style component architecture.

## Features

- WordPress-powered pages and content
- Coffee shop menu with coffee and food categories
- Gallery with PhotoSwipe lightbox
- WordPress blog posts and category pages
- Coffee process page
- Contact form integrated with Contact Form 7
- Interactive location map with Leaflet
- Responsive Tailwind CSS styling
- Astro client navigation between pages
- Zod validation for WordPress API responses
- Notyf notifications for contact form feedback

## Tech Stack

- [Astro](https://astro.build/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [WordPress REST API](https://developer.wordpress.org/rest-api/)
- [Advanced Custom Fields](https://www.advancedcustomfields.com/)
- [Zod](https://zod.dev/)
- [PhotoSwipe](https://photoswipe.com/)
- [Leaflet](https://leafletjs.com/)
- [Notyf](https://carlosroso.com/notyf/)

## Requirements

- Node.js 22.23.4 or newer
- npm
- A WordPress installation with the project API endpoints
- Contact Form 7 for the contact form
- Advanced Custom Fields with fields matching the project schemas

## Environment Variables

Copy `.env.example` to `.env.development` for local development:

```sh
cp .env.example .env.development
```

Configure:

```dotenv
API_URL=
HOME_URL=
BE_BASE_URL=
```

| Variable      | Purpose                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------ |
| `API_URL`     | WordPress custom REST API base URL used to retrieve pages, posts, categories, and products |
| `HOME_URL`    | WordPress site URL used by the Contact Form 7 REST endpoint                                |
| `BE_BASE_URL` | WordPress backend host used to allow remote Astro image optimization                       |

Example local values can use the XAMPP WordPress installation address:

```dotenv
API_URL=http://localhost/wordpress/wp-json/wp/v2
HOME_URL=http://localhost/wordpress
BE_BASE_URL=localhost
```

The actual endpoints must match the custom WordPress API fields and routes used by this project.

## Installation

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

Astro will be available at `http://localhost:4321`.

For background-server management:

```sh
astro dev --background
astro dev status
astro dev logs
astro dev stop
```

## Available Pages

| Route                    | Description                          |
| ------------------------ | ------------------------------------ |
| `/`                      | Homepage and featured gallery        |
| `/nosotros`              | About the coffee shop                |
| `/proceso`               | Coffee process and preparation steps |
| `/menu`                  | Coffee and food menu                 |
| `/galeria`               | Full image gallery                   |
| `/blog`                  | Blog post listing                    |
| `/blog/[slug]`           | Individual blog post                 |
| `/blog/categoria/[slug]` | Posts filtered by category           |
| `/contacto`              | Contact form and map                 |
| `/404`                   | Not found page                       |

## Project Structure

```text
src/
├── actions/         # Astro server actions
├── assets/          # Local images and SVG artwork
├── components/
│   ├── blog/        # Blog listing, posts, categories, metadata
│   ├── contact/     # Contact form and Leaflet map
│   ├── gallery/     # Home and full-page galleries
│   ├── menu/        # Coffee and food menu components
│   └── ui/          # Header, navigation, footer, shared UI
├── layouts/         # Main application layout
├── pages/           # Astro file-based routes
├── styles/          # Global Tailwind CSS configuration
├── types/           # Zod schemas for WordPress API data
└── utils/           # Shared format and PhotoSwipe utilities
public/              # Public static files
```

## WordPress Integration

WordPress content is fetched at build/render time from custom REST API endpoints. The application expects:

- WordPress pages with a `slug`
- Featured image data in `thumbnail`, `medium`, `medium_large`, `large`, and `full` sizes
- ACF fields for subtitles and page-specific content
- Gallery items with large and full image URLs and dimensions
- Product posts with title, featured images, description, and price
- Post categories and category details
- A Contact Form 7 form with ID `213`

API responses are checked against schemas in `src/types/index.ts`.

## PhotoSwipe

PhotoSwipe initialization is shared through `setupPhotoSwipe()` in `src/utils/index.ts`.

```astro
<script>
	import { setupPhotoSwipe } from "@/utils";

	setupPhotoSwipe("#gallery");
</script>
```

The utility recreates the lightbox after Astro client navigation and destroys it before page swaps to prevent stale DOM bindings.

## Build

```sh
npm run build
```

The production output is generated in `dist/`.

Preview the build:

```sh
npm run preview
```

## Scripts

| Command                   | Action                             |
| ------------------------- | ---------------------------------- |
| `npm run dev`             | Start the Astro development server |
| `npm run build`           | Build the production site          |
| `npm run preview`         | Preview the production build       |
| `npm run astro -- --help` | View Astro CLI help                |

## Troubleshooting

### WordPress content does not load

- Confirm `API_URL` points to the correct WordPress REST endpoint.
- Confirm the WordPress server is running and accessible.
- Verify page, post, product, and category slugs.
- Verify custom REST fields match `src/types/index.ts`.

### WordPress images do not optimize

Set `BE_BASE_URL` to the WordPress backend host and restart the Astro server.

### Contact form messages fail

- Confirm `HOME_URL` points to the WordPress installation.
- Confirm Contact Form 7 is installed.
- Confirm the form ID is `213`.
- Verify CORS and WordPress endpoint permissions.

## Astro Documentation

- [Astro documentation](https://docs.astro.build/)
- [Pages and routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Client-side navigation](https://docs.astro.build/en/guides/view-transitions/)
- [Remote images](https://docs.astro.build/en/guides/images/)
