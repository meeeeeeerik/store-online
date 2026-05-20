# Online Store

A training e-commerce project built as part of a Frontend Development course (Module 13). Product data is fetched from the public [Fake Store API](https://fakestoreapi.com).

🚀 **Live demo:** [online-store-by-merdan.netlify.app](https://online-store-by-merdan.netlify.app/)

## Tech Stack

- **React 18** — UI library
- **Redux Toolkit** — cart state management
- **React Router DOM v7** — client-side routing
- **Tailwind CSS** — styling
- **Framer Motion** — animations (modals, transitions)
- **CRACO** — CRA configuration customization

## Features

- Browse all products on the main page
- Filter products by category (`/products/:category`)
- Search products by name (`/search`)
- Shopping cart — add, remove, and adjust item quantities
- User authentication and registration via modal window
- Session and cart persistence via `localStorage`
- Responsive mobile menu

## Project Structure

```
src/
├── components/       # Header, footer, product cards, modals
├── hooks/            # Custom hooks for API requests
├── pages/            # Main page, search page, category page
├── store/            # Redux store and cart slice
└── ui/               # Reusable UI elements (buttons, inputs, loader)
```

## Getting Started

```bash
npm install
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```
