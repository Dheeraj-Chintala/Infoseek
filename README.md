# InfoSeek 

**InfoSeek** is a modern, high-performance, intelligent mock search platform designed with a clean, minimalist production-grade UI. Inspired by the aesthetics of Google Search and modern AI tools, it provides a fast and highly responsive user experience.

##  Features
- **Production-Grade UI**: Carefully crafted light mode design with glassmorphic touches, subtle borders, and precise alignment.
- **Smart Search Suggestions**: Instant real-time search suggestions with full keyboard navigation (Arrow keys + Enter) and click-outside dismissal.
- **Responsive Layout**: perfectly centered fluid layout that adapts dynamically to ultra-wide desktop monitors, tablets, and mobile devices.
- **Client-Side Engine**: Performs intelligent mock relevance scoring based on document titles, descriptions, and tag associations.

##  Tech Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Routing**: React Router DOM

---

##  Running Locally

To run InfoSeek on your own machine, ensure you have [Node.js](https://nodejs.org/) installed, then follow these steps:

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/Dheeraj-Chintala/Infoseek.git
   cd "Infoseek project"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173/` in your browser. The app supports Hot Module Replacement (HMR), so any code changes will instantly appear on your screen.

---

##  Running in GitHub Codespaces

You can run this project entirely in your browser using GitHub Codespaces without installing anything locally.

1. Navigate to the main page of the repository on GitHub.
2. Click the green **Code** button.
3. Switch to the **Codespaces** tab.
4. Click **Create codespace on main** (or click the plus icon).
5. A new browser tab will open setting up a VS Code environment. Wait for the terminal to finish loading.
6. In the terminal at the bottom, install dependencies:
   ```bash
   npm install
   ```
7. Start the development server:
   ```bash
   npm run dev
   ```
8. GitHub Codespaces will detect the running port (5173) and show a popup notification in the bottom right corner. Click **Open in Browser** to view the app.

---

##  Project Structure
- `src/pages/` - Main views (Landing Page, Search Results Page).
- `src/components/` - Reusable UI components (SearchBar, SearchResultCard).
- `src/data/` - Mock JSON databases containing searchable documents.
- `src/utils/` - Core search and highlighting utility functions.
