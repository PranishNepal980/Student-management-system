# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## MongoDB API

1. Install frontend dependencies from the project root with `npm install`.
2. Install server dependencies with `npm install --prefix server`.
3. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` to your MongoDB connection string.
4. Start the API with `npm start --prefix server`.
5. In another terminal, run the frontend from the project root with `npm run dev`.

The API listens on port `5000` by default. Set `PORT` in `server/.env` to override it. To use a different API origin in the frontend, set `VITE_API_URL` in a root `.env` file.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
