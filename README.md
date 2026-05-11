# BizBloom - Web Development Agency Website

A modern, production-ready website for a web development agency built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

![BizBloom Logo](./public/logo.png)

## 🌟 Features

- **Hero Section** - Eye-catching landing with animated background and CTAs
- **Services** - 6 core services with icons and descriptions
- **Portfolio** - Carousel showcasing client projects
- **Testimonials** - Rotating client testimonials with ratings
- **Process** - 6-step development methodology timeline
- **FAQ** - Expandable accordion with 8 common questions
- **Contact Form** - Email integration with nodemailer
- **WhatsApp Integration** - Floating WhatsApp button for instant chat
- **Responsive Design** - Mobile-first, works on all devices
- **Smooth Animations** - Framer Motion for scroll triggers and transitions
- **SEO Optimized** - Meta tags, structured data, accessibility

## 🚀 Tech Stack

- **Framework**: Next.js 16.2.4 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **UI Components**: React Icons, Swiper
- **Email**: Nodemailer
- **Icons**: React Icons (Fi, Fa)

## 📋 Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn
- Gmail account (for email functionality)

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
cd bizbloom
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

**Required Variables:**

```env
# WhatsApp (your business number - format: country code + number without +)
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210

# LinkedIn company page
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/company/bizbloom

# Email Configuration (Gmail SMTP)
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password  # NOT your Gmail password!

# Email destination for form submissions
CONTACT_EMAIL=hello@bizbloom.io
```

### 3. Gmail App Password Setup

To use the email form feature:

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable **2-Step Verification** if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Select "Mail" and "Windows Computer" (or your OS)
5. Google will generate a 16-character password
6. Copy this password to `GMAIL_APP_PASSWORD` in `.env.local`

### 4. Add Assets

Replace the following files in the `public/` folder:

- `logo.png` - BizBloom logo (recommended: 44x44px, PNG)
- `favicon.ico` - Website favicon (optional)

### 5. Customize Content

Edit these files to customize content:

- `src/components/Services.tsx` - Update services
- `src/components/PortfolioCarousel.tsx` - Update portfolio projects
- `src/components/TestimonialsCarousel.tsx` - Update testimonials
- `src/components/FAQ.tsx` - Update FAQ items
- `src/app/layout.tsx` - Update metadata and company info

## 🏃 Running Locally

```bash
# Development server
npm run dev

# Open http://localhost:3000 in your browser
```

## 🏗️ Building for Production

```bash
# Build the production bundle
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
bizbloom/
├── public/
│   ├── logo.png              # Brand logo
│   └── favicon.ico           # Website favicon
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts  # Email API endpoint
│   │   ├── layout.tsx        # Root layout with Navbar & Footer
│   │   ├── page.tsx          # Homepage - assembles all sections
│   │   └── globals.css       # Global styles & Tailwind config
│   └── components/
│       ├── Navbar.tsx        # Navigation with mobile menu
│       ├── Hero.tsx          # Hero section with CTAs
│       ├── Services.tsx      # Services grid (6 services)
│       ├── PortfolioCarousel.tsx  # Project carousel
│       ├── TestimonialsCarousel.tsx # Client testimonials
│       ├── Process.tsx       # Development process timeline
│       ├── FAQ.tsx           # FAQ accordion
│       ├── ContactForm.tsx   # Contact form with email integration
│       ├── Footer.tsx        # Footer with links & social
│       └── WhatsAppButton.tsx # Floating WhatsApp button
├── .env.example              # Environment variables template
├── .env.local                # Local environment (not committed)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## 🎨 Customization Guide

### Colors & Branding

Edit `src/app/globals.css` to change the color scheme:

```css
:root {
	--color-brand-dark: #0f0f23;      /* Background */
	--color-brand-blue: #2563eb;      /* Primary */
	--color-brand-violet: #7c3aed;    /* Accent */
	/* ... more colors */
}
```

### Typography

Fonts are configured in `globals.css` with system font stack:

```css
body {
	font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, ...;
}
```

### Animations

Framer Motion animations are configured in each component. To adjust:

- **Duration**: Change `duration` in transition objects
- **Delay**: Adjust `delay` values
- **Effects**: Modify `initial`, `animate`, `whileHover` props

## 📧 Email Configuration

### Contact Form Flow

1. User fills contact form
2. Form submitted to `/api/contact`
3. Two emails sent:
	 - **Admin email**: Receives inquiry details
	 - **User email**: Receives confirmation + company info
4. Success message displayed to user

### Troubleshooting Email

**Email not sending?**

- Verify `GMAIL_USER` is correct
- Ensure `GMAIL_APP_PASSWORD` is correct (not Gmail password)
- Check 2-Step Verification is enabled
- Verify `CONTACT_EMAIL` is valid
- Check Gmail "Less secure apps" if using old setup

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import project from GitHub
4. Add environment variables in Vercel dashboard
5. Click "Deploy"

### Deploy to Other Platforms

- **Netlify**: [Guide](https://docs.netlify.com/frameworks/next-js/)
- **AWS**: Use Amplify or EC2
- **DigitalOcean**: Use App Platform
- **Self-hosted**: Use Docker with Node.js

## 📱 Responsive Breakpoints

- **Mobile**: 0px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

All components are optimized for mobile-first design.

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators on buttons
- Color contrast WCAG AA compliant

## 📊 Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting via dynamic imports
- CSS-in-JS with Tailwind (critical CSS)
- Font optimization
- Lazy loading for off-screen content

## 🔒 Security Features

- XSS protection in email HTML
- CSRF tokens on API routes (built-in with Next.js)
- Environment variables for secrets
- Input validation on forms
- Sanitized user input in emails

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### Hot Reload Not Working

- Restart dev server: `npm run dev`
- Clear browser cache
- Check if files are saved

### Styling Issues

- Ensure Tailwind CSS is properly configured
- Clear `.next` folder
- Check for conflicting CSS

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [Nodemailer](https://nodemailer.com/)

## 📄 License

© 2024 BizBloom. All rights reserved.

## 🤝 Support

For issues or questions:

- 📧 Email: hello@bizbloom.io
- 💬 WhatsApp: [Contact](https://wa.me/919876543210)
- 🔗 LinkedIn: [@bizbloom](https://linkedin.com/company/bizbloom)

---

**Built with ❤️ by BizBloom**
