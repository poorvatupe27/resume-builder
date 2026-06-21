# 📝 Resume Builder

A free, modern online resume builder that lets you create professional resumes and download them as PDF — no sign-up required.

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Live Preview** — See your resume update in real-time as you type
- **PDF Download** — Generate and download a professional PDF with one click
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile
- **No Sign-up** — Start building your resume immediately
- **Modern UI** — Clean, professional design with smooth animations

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/resume-builder.git
   cd resume-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🌐 Deployment (Vercel)

This project is pre-configured for Vercel deployment:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Vercel will auto-detect the Vite configuration
4. Click **Deploy** — that's it!

Alternatively, using the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 🛠 Tech Stack

| Technology   | Purpose                |
| ------------ | ---------------------- |
| React 18     | UI framework           |
| Vite 6       | Build tool & dev server|
| html2pdf.js  | PDF generation         |
| Vanilla CSS  | Styling                |

## 📁 Project Structure

```
resume-builder/
├── public/              # Static assets
├── src/
│   ├── components/
│   │   ├── common/      # Reusable UI components (Button, InputField, etc.)
│   │   ├── Header/      # App header
│   │   ├── Footer/      # App footer with credits
│   │   ├── ResumeForm/  # Form for entering resume data
│   │   └── ResumePreview/ # Live resume preview & PDF target
│   ├── App.jsx          # Main application component
│   ├── App.css          # App layout styles
│   ├── index.css        # Global styles & design tokens
│   └── main.jsx         # React entry point
├── index.html           # HTML entry
├── package.json
├── vite.config.js
├── vercel.json          # Vercel deployment config
└── README.md
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
