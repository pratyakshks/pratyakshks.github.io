# Pratyaksh Kumar Singh — Developer Portfolio

A high-performance, precision engineering developer portfolio for **Pratyaksh Kumar Singh** (Software Engineer & AI/ML Specialist at Nagarro, UPES graduate May 2025).

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, following the **Linear / Raycast Precision Dark** design system (`#09090b`). Includes an interactive production showcase featuring autonomous Model Context Protocol (MCP) agent execution and Azure Databricks query optimization.

---

## ⚡ Tech Stack

- **Framework**: Next.js 15 (App Router, Static Export `output: 'export'`)
- **UI & Runtime**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **Interactivity & Animation**: Framer Motion
- **Icons**: Lucide React
- **Hosting Target**: GitHub Pages (Zero-config automated via GitHub Actions)

---

## 🚀 Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the live hot-reloading development preview.

### 3. Build & Static Export
```bash
npm run build
```
Generates production-optimized static assets in the `out/` folder with `.nojekyll` pre-configured for GitHub Pages.

---

## 🌐 Deploying to GitHub Pages (`pratyakshks.github.io`)

The project is pre-configured with a zero-config GitHub Actions deployment workflow at `.github/workflows/deploy.yml`.

### Step-by-Step Deployment:

1. **Create Repository on GitHub**:
   - Go to [GitHub](https://github.com/new)
   - Name the repository exactly:
     ```
     pratyakshks.github.io
     ```
   - Make it **Public**.

2. **Push Local Code**:
   In your project directory (`c:\Users\hp\Documents\Programs\Portfolio`), open terminal/PowerShell and run:
   ```bash
   git init
   git add .
   git commit -m "feat: complete developer portfolio"
   git branch -M main
   git remote add origin https://github.com/pratyakshks/pratyakshks.github.io.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - In your GitHub repository:
     - Go to **Settings** → **Pages**
     - Under **Build and deployment** → **Source**, select **GitHub Actions**.

4. **Live URL**:
   Within ~60 seconds, GitHub Actions will compile and host the portfolio at:
   👉 **`https://pratyakshks.github.io`**

---

## 📁 Key File Structure

```
Portfolio/
├── .github/workflows/deploy.yml    # GitHub Actions automated Pages deployment
├── public/
│   ├── .nojekyll                   # Bypasses Jekyll processing on GitHub Pages
│   └── resume.pdf                  # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root HTML & metadata
│   │   ├── page.tsx                # Single-page layout
│   │   └── globals.css             # Tailwind base styles & precision tokens
│   ├── components/
│   │   ├── Navbar.tsx              # Glassmorphic header with Cmd+K trigger & quick links
│   │   ├── Hero.tsx                # Headline, live availability, GitHub link, metrics
│   │   ├── InteractiveWorkShowcase.tsx # MCP agent simulation & Databricks query optimizer
│   │   ├── Experience.tsx          # Career timeline (Nagarro, IIT Kharagpur, IBM)
│   │   ├── Projects.tsx            # Engineering cards with architectural modals & repo links
│   │   ├── Skills.tsx              # Category-filtered skill matrices
│   │   ├── Certifications.tsx      # Databricks, Azure AI, AWS, and IIT KGP honors
│   │   ├── Contact.tsx             # 1-click clipboard copy + direct mail form
│   │   ├── Footer.tsx              # System info & social links
│   │   └── CommandPalette.tsx      # Ctrl+K modal quick navigator
│   └── data/
│       └── portfolioData.ts        # Centralized resume & portfolio content
├── next.config.mjs                 # Static export config (output: 'export')
├── tailwind.config.ts              # Custom typography, border tokens, zinc palette
└── tsconfig.json                   # TypeScript configuration
```

---

## ✏️ Updating Profile & Content

All portfolio content is centralized in a single file:
👉 **`src/data/portfolioData.ts`**

To update links, experience, or skills, modify the corresponding entry in `portfolioData.ts`:
- **GitHub**: `https://github.com/pratyakshks`
- **LinkedIn**: `https://linkedin.com/in/<your-handle>`
- **Email**: `pratyakshsk12@gmail.com`
- **Phone**: `+91-7983340700`
- **Resume**: Replace `public/resume.pdf` anytime you want to publish an updated version.
