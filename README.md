# Create Node.js App

A CLI to quickly scaffold production-ready Node.js applications using an Express and TypeScript starter template.

The underlying template provides a **production-ready REST API backend starter**, built with Express and TypeScript, giving you a solid foundation for building real-world backend applications without setting everything up from scratch.

## Quick Start

Create a new Node.js project by running:

```bash
npx @vmundhra/create-nodejs-app my-app
```

Or:

```bash
npm init @vmundhra/nodejs-app my-app
```

Replace `my-app` with your desired project directory name.

Once the setup is complete, navigate to your project:

```bash
cd my-app
```

Start the development server:

```bash
pnpm dev
```

If you're using npm:

```bash
npm run dev
```

## Requirements

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) >= 24
- [Git](https://git-scm.com/)

## Package Manager

[**pnpm**](https://pnpm.io/) is the recommended package manager and is used by default when available.

If pnpm is not installed, the CLI automatically falls back to **npm** to install the project dependencies.

We recommend using pnpm for the best experience.

To install pnpm:

```bash
npm install -g pnpm
```

## Template

The generated project is based on the **Node.js Express TypeScript Starter**, a production-ready REST API backend starter.

For detailed documentation, features, architecture, configuration, environment variables, and available scripts, visit the template repository:

**[Node.js Express TypeScript Starter](https://github.com/vmundhra/node-express-ts-starter)**

## Available Commands

The CLI provides two executable commands:

```bash
create-nodejs-app my-app
```

Or use the shorter alias:

```bash
cna my-app
```

These commands are available after installing the CLI globally:

```bash
npm install -g @vmundhra/create-nodejs-app
```

## License

This project is licensed under the [MIT License](LICENSE).
