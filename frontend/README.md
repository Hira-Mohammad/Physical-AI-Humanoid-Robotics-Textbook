# Physical AI Textbook - Frontend

This directory contains the frontend for the **Physical AI & Humanoid Robotics Textbook**, built with **[Docusaurus 3.9](https://docusaurus.io/)**.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm start
```

The website will start at [http://localhost:3000](http://localhost:3000). Only one Docusaurus instance can run on this port at a time.

### 3. Build for Production

```bash
npm run build
```

The static build will be generated in the `build` directory.

### 4. Serve Production Build

```bash
npm run serve
```

## 🏗️ Project Structure

- `/blog`: Contains the blog posts.
- `/docs`: Contains the core documentation (textbook modules).
- `/src`: Contains React components, pages, and custom CSS.
- `/static`: Static assets (images, fonts, etc.).
- `docusaurus.config.ts`: Main configuration file for the site.
- `sidebars.ts`: Sidebar configuration.

## 🎨 Styling

We use **[Infima](https://infima.dev/)** (Docusaurus's default styling framework) along with standard CSS Modules for custom components.

## 🔌 Environment Variables

Create a `.env` file in this directory if you need to override default configuration:

```ini
# Example
CHATKIT_URL=http://localhost:8000/api/chat
```

## 📚 Learn More

- [Docusaurus Documentation](https://docusaurus.io/docs)
- [React Documentation](https://reactjs.org/)
