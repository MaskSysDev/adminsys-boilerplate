# Design System

This project acts as the central **Design System Registry** and **Documentation Hub** for the ecosystem. It serves as a point of reference for other projects, providing reusable components and comprehensive descriptions.

## ✨ Features

- **Component Registry**: Source code for reusable UI elements in `src/registry` designed to be consumed by other apps.
- **Documentation Site**: Built with [Fumadocs](https://fumadocs.vercel.app), serving content from `content/docs`.
- **Modern Stack**: Next.js 16, React 19, and Tailwind CSS 4.
- **Type Safety**: Full TypeScript support with strict type checking.

## 🚀 Getting Started

Install the dependencies:

```bash
pnpm install
# or
npm run install
# or
yarn install
```

Start the development server (runs on port 3006 by default):

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

This project has two main responsibilities represented by its structure:

- **`src/registry/`**: **The Core**. Contains the source code for components, hooks, and utilities that are distributed to other applications.
- **`content/docs/`**: **The Content**. Contains MDX files and assets that generate the documentation website.
- `src/app/`: The Next.js application that renders the documentation site.
- `src/scripts/`: Scripts for building and managing the registry.

## 🛠️ Useful Scripts

- `dev`: Starts the development server
- `build`: Builds the application for production
- `start`: Starts the production server
- `registry:build`: Builds the registry JSON files for component distribution.
- `ui:add`: Adds a new component Shadcn UI to the registry.
- `check-types`: Runs TypeScript to check for type errors

## ☁️ Deployment

The easiest way to deploy is using [Vercel](https://vercel.com/), but you can use any Node.js-compatible service.

## 📝 License

This project is under the MIT license. See the [LICENSE](LICENSE) file for more details.

