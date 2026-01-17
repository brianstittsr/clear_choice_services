# Clear Choice Services

A modern, responsive website for Clear Choice Services - a professional cleaning company. Built with Next.js 15, Tailwind CSS 4, and ShadCN UI components.

## Features

- **Modern Design**: Clean, professional design with a blue/teal color scheme
- **Responsive**: Fully responsive layout that works on all devices
- **Fast Performance**: Built with Next.js App Router for optimal performance
- **Accessible**: Follows accessibility best practices
- **SEO Optimized**: Includes meta tags and structured data for search engines

## Pages

- **Home** (`/`) - Hero section, services overview, testimonials, and CTA
- **Services** (`/services`) - Detailed information about all cleaning services
- **About** (`/about`) - Company story, mission, values, and team
- **Contact** (`/contact`) - Contact form and company information

## Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
- [ShadCN UI](https://ui.shadcn.com/) - Re-usable UI components
- [Lucide Icons](https://lucide.dev/) - Beautiful open-source icons

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/brianstittsr/clear_choice_services.git
   cd clear_choice_services
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── globals.css         # Global styles and CSS variables
│   ├── layout.tsx          # Root layout with header/footer
│   └── page.tsx            # Home page
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Footer.tsx      # Site footer
│   │   └── index.ts        # Layout exports
│   └── ui/                 # ShadCN UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── textarea.tsx
│       └── ...
└── lib/
    └── utils.ts            # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Colors

The color scheme can be customized in `src/app/globals.css`. The site uses CSS custom properties for theming:

- `--primary` - Main brand color (blue)
- `--accent` - Secondary accent color (teal)
- `--background` - Background color
- `--foreground` - Text color

### Content

Update the content in each page file:
- Company information in `src/app/about/page.tsx`
- Services in `src/app/services/page.tsx`
- Contact details in `src/app/contact/page.tsx` and `src/components/layout/Footer.tsx`

## Deployment

This project can be deployed to any platform that supports Next.js:

- [Vercel](https://vercel.com/) (recommended)
- [Netlify](https://www.netlify.com/)
- [AWS Amplify](https://aws.amazon.com/amplify/)
- Self-hosted with Node.js

## License

This project is private and proprietary to Clear Choice Services.

## Contact

For questions or support, contact Clear Choice Services at info@clearchoiceservices.com.
