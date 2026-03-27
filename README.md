# My Product – SaaS Product Website

![App Preview](https://imgix.cosmicjs.com/d8a8ed30-29a8-11f1-80f3-d192c421c2e6-autopilot-photo-1438761681033-6461ffad8d80-1774594059134.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive SaaS product website built with Next.js 16 and Cosmic CMS. Showcases product features, pricing tiers, documentation, and customer testimonials in a beautifully designed interface.

## Features

- 🏠 **Dynamic Homepage** – Hero section with feature highlights, pricing preview, and testimonials
- 🚀 **Features Page** – Grid layout showcasing all product features with icons and ordering
- 💰 **Pricing Page** – Interactive pricing cards with featured plan highlighting
- 📖 **Documentation Hub** – Category-filtered documentation with individual page routing
- 💬 **Testimonials Page** – Customer stories with star ratings and headshots
- 📱 **Fully Responsive** – Beautiful on all devices from mobile to desktop
- ⚡ **Server-Side Rendered** – Optimal performance and SEO with Next.js App Router
- 🎨 **Modern Design** – Indigo-to-violet gradient palette with smooth animations

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69c627baf9808e52fa7d67c6&clone_repository=69c62b26f9808e52fa7d68ee)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a SaaS product website with features, pricing tiers, documentation pages, and customer testimonials."

### Code Generation Prompt

> "Build a Next.js application for an online business called 'My Product'. The content is managed in Cosmic CMS with the following object types: features, pricing-tiers, documentation-pages, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **[Next.js 16](https://nextjs.org/)** – React framework with App Router
- **[React 19](https://react.dev/)** – UI library
- **[TypeScript](https://www.typescriptlang.org/)** – Type-safe JavaScript
- **[Tailwind CSS 3](https://tailwindcss.com/)** – Utility-first CSS framework
- **[Cosmic](https://www.cosmicjs.com)** – Headless CMS for content management
- **[@cosmicjs/sdk](https://www.cosmicjs.com/docs)** – Official Cosmic SDK

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) runtime installed
- A [Cosmic](https://www.cosmicjs.com) account with the content models set up

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd my-product

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Run the development server
bun dev
```

### Environment Variables

Create a `.env.local` file with:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching Features
```typescript
const { objects } = await cosmic.objects
  .find({ type: 'features' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);
```

### Fetching Pricing Tiers
```typescript
const { objects } = await cosmic.objects
  .find({ type: 'pricing-tiers' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);
```

## Cosmic CMS Integration

This application integrates with the following Cosmic object types:

| Object Type | Description |
|---|---|
| `features` | Product features with name, description, icon, and display order |
| `pricing-tiers` | Pricing plans with price, description, included features, and CTA |
| `documentation-pages` | Documentation content with categories and ordering |
| `testimonials` | Customer testimonials with ratings, headshots, and company info |

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Netlify
1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables in site settings
5. Deploy!

<!-- README_END -->