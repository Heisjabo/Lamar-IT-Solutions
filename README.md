# Lamar IT Solutions - Next.js Website

A modern, responsive website for Lamar IT Solutions built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## Features

- ✅ **Next.js 15** with App Router
- ✅ **React 19** with Server Components
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **Framer Motion** for animations
- ✅ **Radix UI** components
- ✅ **WhatsApp Integration** for checkout and contact (+250781141080)
- ✅ **Product Management API** - Easy to manage products via `/app/api/products/route.ts`
- ✅ **Shopping Cart** functionality
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **SEO Optimized** with Next.js metadata

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Navigate to the project directory:
```bash
cd lamar-it-nextjs
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
lamar-it-nextjs/
├── app/
│   ├── api/
│   │   └── products/
│   │       └── route.ts          # Products API endpoint
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── providers.tsx              # Theme provider
├── components/
│   ├── About.tsx                   # About section
│   ├── CartContext.tsx            # Shopping cart context
│   ├── Contact.tsx                 # Contact section
│   ├── Footer.tsx                  # Footer component
│   ├── Header.tsx                  # Header/Navigation
│   ├── Hero.tsx                    # Hero section
│   ├── Services.tsx                # Services section
│   ├── Shop.tsx                    # Shop/Products section
│   ├── figma/
│   │   └── ImageWithFallback.tsx  # Image component with fallback
│   └── ui/                         # UI components (shadcn/ui)
├── public/
│   └── assets/
│       └── logo.png                # Company logo
└── package.json
```

## Managing Products

Products are managed in `/app/api/products/route.ts`. To add, edit, or remove products:

1. Open `/app/api/products/route.ts`
2. Modify the `products` array
3. The changes will be reflected immediately

### Example: Adding a Product

```typescript
{
  id: "9",
  name: "New Product",
  price: 199.99,
  image: "https://example.com/image.jpg",
  category: "CCTV",
  description: "Product description here.",
  stock: 10
}
```

### Future: Database Integration

You can easily connect this to a database (MongoDB, PostgreSQL, etc.) by:
1. Installing a database client (e.g., `mongoose`, `prisma`)
2. Replacing the static array with database queries
3. Adding POST, PUT, DELETE methods to the API route

## WhatsApp Integration

The website includes WhatsApp integration for:
- **Checkout**: When users click "Checkout via WhatsApp" in the cart
- **Contact Form**: When users submit the contact form

The WhatsApp number is set to: **+250781141080**

To change the WhatsApp number, update it in:
- `/components/Shop.tsx` (line 12)
- `/components/Contact.tsx` (line 9)
- `/components/Footer.tsx` (line 5)

## Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Then start the production server:
```bash
npm start
# or
yarn start
# or
pnpm start
```

## Deployment

This Next.js app can be deployed on:
- **Vercel** (recommended) - [vercel.com](https://vercel.com)
- **Netlify** - [netlify.com](https://netlify.com)
- **AWS** - Using AWS Amplify or EC2
- **Any Node.js hosting** - That supports Next.js

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and deploy

## Customization

### Changing Colors

Edit `/app/globals.css` to change the color scheme:
- Primary: `#003d7a` (Blue)
- Secondary: `#e31e24` (Red)

### Adding Pages

1. Create a new file in `/app/` directory (e.g., `about/page.tsx`)
2. Add navigation links in `/components/Header.tsx`

### Modifying Components

All components are in `/components/` directory. They use:
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Radix UI** for accessible components

## Support

For issues or questions, contact:
- WhatsApp: +250781141080
- Email: info@lamaritsolutions.com

## License

© 2024 Lamar IT Solutions. All rights reserved.

