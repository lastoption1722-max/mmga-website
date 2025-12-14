# Maharashtra Mature Gymnastics Association (MMGA)

A modern, production-ready React website for Maharashtra Mature Gymnastics Association built with TypeScript, styled-components, and EmailJS integration.

![MMGA Website](public/images/hero.jpg)

## 🌟 Features

- **Responsive Design**: Fully responsive layout optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with Netflix-red (#E50914) accent colors
- **Animated Hero Section**: Eye-catching letter-by-letter typing animation on hero text
- **Team Showcase**: Beautiful grid layout with hover effects for team members
- **About Section**: Comprehensive information with statistics, achievements, and image gallery
- **Contact Form**: Fully validated contact form with EmailJS integration
- **Newsletter Signup**: Footer newsletter subscription form
- **Smooth Scrolling**: Single-page application with smooth scroll navigation
- **Accessibility**: Semantic HTML with ARIA labels and proper color contrast
- **SEO Optimized**: Meta tags for search engines and social media sharing

## 🎨 Design Theme

- **Primary Color**: Netflix Red (#E50914)
- **Typography**: 
  - Headings: Montserrat (Google Fonts)
  - Body: Roboto (Google Fonts)
- **Visual Style**: Modern, bold, with soft drop-shadows and generous spacing

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd webapp
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure EmailJS** (see [Email Integration Setup](#-email-integration-setup) below):
   ```bash
   cp .env.example .env
   # Edit .env with your EmailJS credentials
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

5. **Build for production**:
   ```bash
   npm run build
   ```

   The production-ready files will be in the `dist/` folder.

## 📧 Email Integration Setup

The contact form uses [EmailJS](https://www.emailjs.com/) to send emails without a backend server.

### Step-by-Step EmailJS Configuration

1. **Create a free EmailJS account** at [https://www.emailjs.com/](https://www.emailjs.com/)

2. **Add an email service**:
   - Go to Email Services → Add New Service
   - Choose your email provider (Gmail, Outlook, etc.)
   - Follow the setup instructions
   - Copy the **Service ID**

3. **Create an email template**:
   - Go to Email Templates → Create New Template
   - Use these template variables:
     ```
     From: {{from_name}}
     Email: {{from_email}}
     Phone: {{phone}}
     Message: {{message}}
     ```
   - Copy the **Template ID**

4. **Get your Public Key**:
   - Go to Account → General
   - Copy the **Public Key**

5. **Configure environment variables**:
   Create a `.env` file in the project root:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id_here
   VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   VITE_RECEIVER_EMAIL=info@mmga.example.com
   ```

6. **Test the contact form**:
   - Start the dev server: `npm run dev`
   - Navigate to the Contact section
   - Fill out and submit the form
   - Check your email inbox

## 📁 Project Structure

```
webapp/
├── public/
│   └── images/              # Static images (hero, team members, gallery)
│       ├── hero.jpg
│       ├── coach1.jpg
│       ├── coach2.jpg
│       └── coach3.jpg
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.tsx       # Fixed navigation bar
│   │   ├── Hero.tsx         # Hero section with animated text
│   │   ├── Team.tsx         # Team members grid
│   │   ├── About.tsx        # About section with stats
│   │   ├── Contact.tsx      # Contact form with validation
│   │   └── Footer.tsx       # Footer with links and newsletter
│   ├── data/
│   │   └── teamData.ts      # Team member information
│   ├── styles/
│   │   ├── theme.ts         # Theme configuration (colors, fonts, etc.)
│   │   └── GlobalStyles.ts  # Global CSS styles
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   ├── utils/
│   │   └── validation.ts    # Form validation logic
│   ├── test/
│   │   ├── setup.ts         # Test configuration
│   │   └── validation.test.ts # Validation tests
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── .env.example             # Environment variables template
├── .env                     # Environment variables (git-ignored)
├── .gitignore               # Git ignore file
├── .prettierrc              # Prettier configuration
├── index.html               # HTML entry point with SEO meta tags
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
├── vitest.config.ts         # Vitest test configuration
└── README.md                # This file
```

## 🧪 Testing

The project includes unit tests using Vitest and React Testing Library.

### Run tests:
```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Test coverage:
- Contact form validation logic
- Form field validation rules
- Error handling

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
| `npm run test:ui` | Run tests with UI |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |

## 🚢 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Add environment variables**:
   - Go to your Vercel project settings
   - Add the EmailJS environment variables:
     - `VITE_EMAILJS_SERVICE_ID`
     - `VITE_EMAILJS_TEMPLATE_ID`
     - `VITE_EMAILJS_PUBLIC_KEY`
     - `VITE_RECEIVER_EMAIL`

4. **Redeploy** to apply environment variables

### Deploy to Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

4. **Configure environment variables**:
   - Go to Site Settings → Build & Deploy → Environment
   - Add the EmailJS environment variables

### Deploy to GitHub Pages

1. **Update `vite.config.ts`**:
   ```typescript
   export default defineConfig({
     base: '/repository-name/',
     // ... rest of config
   });
   ```

2. **Build and deploy**:
   ```bash
   npm run build
   gh-pages -d dist
   ```

## 🎨 Customization

### Change Colors

Edit `src/styles/theme.ts`:
```typescript
export const theme = {
  colors: {
    primary: '#E50914', // Change this to your brand color
    // ... other colors
  },
  // ... rest of theme
};
```

### Update Team Members

Edit `src/data/teamData.ts`:
```typescript
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Your Name',
    role: 'Your Role',
    bio: 'Your bio...',
    image: '/images/your-image.jpg',
  },
  // ... more members
];
```

### Replace Images

Replace placeholder images in `public/images/`:
- `hero.jpg` - Hero background (1920x1080 recommended)
- `coach1.jpg`, `coach2.jpg`, `coach3.jpg` - Team member photos (600x600 recommended)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security

- No sensitive data stored in frontend code
- EmailJS handles email delivery securely
- Environment variables protect API keys
- Form validation prevents malicious input
- HTTPS recommended for production

## 📄 License

This project is private and proprietary to Maharashtra Mature Gymnastics Association.

## 👥 Team

- **Development**: Professional React development team
- **Design**: Modern UI/UX design
- **Content**: Maharashtra Mature Gymnastics Association

## 📞 Support

For technical support or questions:
- Email: info@mmga.example.com
- Website: [MMGA Website URL]

## 🙏 Acknowledgments

- React & TypeScript community
- styled-components for powerful CSS-in-JS
- EmailJS for easy email integration
- Framer Motion for smooth animations
- Google Fonts for beautiful typography

---

**Built with ❤️ for Maharashtra Mature Gymnastics Association**
