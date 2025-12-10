# Dads on the Glass 🏒

A community website for hockey dads who stand on the glass, supporting their kids with pride and passion.

## Getting Started

This is a Next.js project optimized for deployment on Vercel.

### Prerequisites

- Node.js 18+ installed on your machine
- A GitHub account
- A Vercel account (free)

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deploying to Vercel

### Method 1: GitHub + Vercel (Recommended)

1. **Push to GitHub:**
   - Create a new repository on GitHub
   - Push this code to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Dads on the Glass"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/dads-on-the-glass.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Next.js settings
   - Click "Deploy"

That's it! Vercel will build and deploy your site automatically. Every time you push to GitHub, it will redeploy.

### Method 2: Direct Deploy with Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and your site will be live!

## Project Structure

```
dads-on-the-glass/
├── app/
│   ├── globals.css       # Global styles with hockey theme
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Homepage
├── public/               # Static assets (add images here)
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind customization
└── package.json          # Dependencies
```

## Customization

### Colors
Edit `tailwind.config.js` to change the ice blue and rink colors.

### Content
Edit `app/page.tsx` to update text, features, and sections.

### Fonts
The site uses:
- **Oswald** for headlines (bold, sporty)
- **Roboto Condensed** for body text

## Features

- ✅ Fully responsive design
- ✅ Hockey-themed ice blue gradients
- ✅ Smooth animations and hover effects
- ✅ Glass morphism effects
- ✅ Optimized for Vercel deployment
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling

## Built With

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

## License

Built with pride for hockey dads everywhere.
