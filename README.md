# Veloce - Storefront Application

A luxury e-commerce single-page application built with Angular 17, showcasing exotic and high-performance vehicles.

## Features

- **Product List** — Browse the curated fleet with photos, names, and prices
- **Product Detail** — Full vehicle details with description, photo, and add-to-cart
- **Shopping Cart** — Manage selections with quantity controls and live total
- **Checkout Form** — Validated form collecting shipping and payment details
- **Order Confirmation** — Success page with order summary after checkout

## Tech Stack

- Angular 17 (standalone components)
- TypeScript
- Angular Router (single-page, no reloads)
- Angular HttpClient (reads `assets/data.json`)
- Reactive BehaviorSubject pattern for cart state
- Google Fonts: Cormorant Garamond + DM Mono

## Installation & Launch

```bash
npm install
ng serve
```

Then open [http://localhost:4200](http://localhost:4200) in your browser.
