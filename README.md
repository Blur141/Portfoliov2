# Mohammed Niyas NF — Personal Portfolio v2

A personal portfolio website built with Next.js, showcasing my experience as a Linux Engineer and my journey into Cybersecurity. Features a dark/light theme toggle, smooth animations, and a fully responsive design.

**Live site:** *(coming soon — deploying to Vercel)*

---

## What's Inside

The site is organized into these sections:

| Section | Description |
|---|---|
| Hero | Introduction and quick overview |
| About | Background, values, and who I am |
| Capabilities | Technical skills — Linux, Security, Cloud, Dev |
| Education | Degrees, diplomas, and certifications |
| Experience | Work history at Integrated Infra Solutions |
| Stack | Tools and technologies I work with |
| Projects | ORION IDS (featured) and other projects |
| Beyond | Interests outside of work |
| Contact | Ways to reach me |

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16.2.6 | React framework (App Router) |
| [React](https://react.dev) | 19 | UI library |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type-safe JavaScript |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion) | 12 | Scroll animations |

---

## Running Locally

**Prerequisites:** Make sure you have [Node.js](https://nodejs.org) (v18 or higher) installed.

### 1. Clone the repository

```bash
git clone https://github.com/Blur141/Portfolio.git
cd Portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page will automatically reload when you make changes to the code.

---

## Available Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local development server |
| `npm run build` | Builds the site for production |
| `npm run start` | Runs the production build locally |
| `npm run lint` | Checks the code for errors |

---

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles and CSS theme variables
│   ├── layout.tsx        # Root layout (fonts, metadata, theme flash prevention)
│   └── page.tsx          # Main page — assembles all sections
└── components/
    ├── ThemeProvider.tsx  # Dark/light mode context and toggle logic
    ├── Navbar.tsx         # Navigation bar with theme toggle button
    ├── Hero.tsx           # Landing section
    ├── About.tsx          # About me
    ├── Capabilities.tsx   # Skills grid
    ├── Education.tsx      # Degrees and certifications
    ├── Experience.tsx     # Work history timeline
    ├── Stack.tsx          # Tech stack display
    ├── Projects.tsx       # Projects showcase
    ├── Beyond.tsx         # Hobbies / off the clock
    ├── Contact.tsx        # Contact links
    └── Footer.tsx         # Footer
```

---

## Theming

The site supports **dark mode** (default) and **light mode**, toggled via the sun/moon button in the navbar.

- Theme preference is saved to `localStorage` so it persists across visits.
- An inline script in `<head>` applies the theme before the page renders to prevent a white flash.
- All colors are defined as CSS custom properties (`--background`, `--accent`, etc.) so every component automatically adapts when the theme changes.

---

## Deploying

The easiest way to deploy is with [Vercel](https://vercel.com) (made by the Next.js team):

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"** and import your repository
4. Click **"Deploy"** — Vercel handles everything automatically

---

## Contact

- **Email:** mohammedniyas654@gmail.com
- **LinkedIn:** [mohammedniyasnf](https://www.linkedin.com/in/mohammedniyasnf/)
- **GitHub:** [Blur141](https://github.com/Blur141)
