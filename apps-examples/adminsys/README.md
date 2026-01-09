# AdminSys

This project is a minimalist starter template for building modern applications using [Next.js 16](https://nextjs.org/), [React 19](https://react.dev/), and [Tailwind CSS 4](https://tailwindcss.com/). It comes pre-configured with best practices, TypeScript, automatic formatting, and linting.

## ✨ Features

- Ready-to-use structure with Next.js 16 (App Router)
- TypeScript support
- Styling with Tailwind CSS 4
- Optimized fonts using `next/font` (Geist and Geist Mono)
- Light/Dark theme system
- Reusable and modular components
- Responsive layout with mobile navigation

## 🚀 Getting Started

### Prerequisites

- Node.js 20.9 or higher
- pnpm (recommended), npm, or yarn

Install the dependencies:

```bash
pnpm install
# or
npm run install
# or
yarn install
```

Start the development server:

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

- `src/app`: Contains all the routes, layouts, and pages of the application. The structure of the subdirectories defines the URL paths.
- `src/components`: Holds all reusable components used throughout the application.
- `src/config`: Centralizes application configuration, including site metadata, environment variables, and validation schemas.
- `src/lib`: Includes utility functions, helper scripts, and font definitions.
- `src/styles`: Contains global style files, primarily `globals.css` for Tailwind CSS base styles.
- `public`: Stores static assets like images, icons, and fonts that are served directly by the browser.

## 🛠️ Useful Scripts

- `dev`: Starts the development server
- `build`: Builds the application for production
- `start`: Starts the production server
- `check-types`: Runs TypeScript to check for type errors

## ☁️ Deployment

The easiest way to deploy is using [Vercel](https://vercel.com/), but you can use any Node.js-compatible service.

## 📝 License

This project is under the MIT license. See the [LICENSE](LICENSE) file for more details.
