# 🚀 Quick Start Guide - MMGA Website

Get the Maharashtra Mature Gymnastics Association website running in 5 minutes!

---

## ⚡ Option 1: Run Locally (Fastest)

```bash
# 1. Navigate to project
cd /home/user/webapp

# 2. Install dependencies (if not already done)
npm install

# 3. Start development server
npm run dev
```

**That's it!** Open http://localhost:5173 in your browser.

> **Note**: Contact form won't send emails without EmailJS configuration (see below).

---

## 📧 Option 2: Run with Email (15 minutes)

### Step 1: Get EmailJS Credentials (5 min)

1. Go to [emailjs.com](https://www.emailjs.com/) and create a free account
2. **Add Email Service**:
   - Dashboard → Email Services → Add New Service
   - Choose Gmail (or your provider)
   - Copy the **Service ID**

3. **Create Template**:
   - Dashboard → Email Templates → Create New
   - Add these variables to your template:
     ```
     Name: {{from_name}}
     Email: {{from_email}}
     Phone: {{phone}}
     Message: {{message}}
     ```
   - Copy the **Template ID**

4. **Get Public Key**:
   - Dashboard → Account → General
   - Copy the **Public Key**

### Step 2: Configure Environment (2 min)

```bash
# Create .env file
cd /home/user/webapp
cp .env.example .env

# Edit .env file and add your credentials
nano .env
```

Replace these values:
```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx     # Your Service ID
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx   # Your Template ID
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx     # Your Public Key
VITE_RECEIVER_EMAIL=your@email.com          # Where emails go
```

Save and exit (Ctrl+O, Enter, Ctrl+X)

### Step 3: Start Development Server (1 min)

```bash
npm run dev
```

Open http://localhost:5173 and test the contact form!

---

## 🌐 Option 3: Deploy to Production (10 minutes)

### Deploy to Vercel (Recommended - Easiest!)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy (from project directory)
cd /home/user/webapp
vercel

# 3. Follow prompts:
#    - Login to Vercel
#    - Link to new project
#    - Deploy!

# 4. Add environment variables in Vercel dashboard:
#    - Go to your project → Settings → Environment Variables
#    - Add all 4 EmailJS variables from .env file
#    - Redeploy: vercel --prod
```

**Done!** Your site is live at `https://your-project.vercel.app`

### Deploy to Netlify (Alternative)

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Build project
cd /home/user/webapp
npm run build

# 3. Deploy
netlify deploy --prod

# 4. Add environment variables:
#    - Go to Site Settings → Build & deploy → Environment
#    - Add all 4 EmailJS variables
```

---

## 🎨 Option 4: Customize Content (20 minutes)

### Update Team Members

Edit `src/data/teamData.ts`:
```typescript
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Your Coach Name',
    role: 'Head Coach',
    bio: 'Your bio here...',
    image: '/images/your-photo.jpg',
  },
  // Add more team members...
];
```

### Replace Images

1. Place your images in `public/images/`:
   - `hero.jpg` (1920x1080) - Hero background
   - `coach1.jpg` (600x600) - Team member 1
   - `coach2.jpg` (600x600) - Team member 2
   - `coach3.jpg` (600x600) - Team member 3

2. Restart dev server to see changes

### Change Primary Color

Edit `src/styles/theme.ts`:
```typescript
export const theme = {
  colors: {
    primary: '#YOUR_HEX_COLOR', // Replace #E50914
    // ...
  },
};
```

---

## 🧪 Run Tests

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Check test coverage
npm run test:coverage
```

All 9 validation tests should pass! ✅

---

## 📦 Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

Build output will be in `dist/` folder (~416KB, 131KB gzipped).

---

## 🔧 Troubleshooting

### Issue: "Module not found" or build errors

**Solution**:
```bash
rm -rf node_modules dist
npm install
npm run build
```

### Issue: Environment variables not working

**Solution**:
- Ensure variables start with `VITE_`
- Restart dev server: Stop (Ctrl+C) and run `npm run dev` again
- Check `.env` file is in project root

### Issue: Contact form not sending emails

**Solution**:
1. Check EmailJS credentials in `.env`
2. Verify EmailJS service is active in dashboard
3. Check browser console for errors
4. Test email template in EmailJS dashboard

### Issue: Port 5173 already in use

**Solution**:
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

---

## 📚 Documentation

- **Full Documentation**: `README.md`
- **Deployment Guide**: `DEPLOYMENT.md`
- **Project Summary**: `PROJECT_SUMMARY.md`
- **This Guide**: `QUICK_START.md`

---

## ✅ Verification Checklist

After starting the dev server, verify:

- [ ] Homepage loads at http://localhost:5173
- [ ] Navbar scrolls smoothly to sections
- [ ] Hero text animates letter-by-letter
- [ ] Team cards display with hover effects
- [ ] About section shows statistics
- [ ] Contact form validates inputs
- [ ] Form shows error messages for invalid data
- [ ] Footer newsletter form validates email
- [ ] Mobile menu works on small screens (< 768px)
- [ ] All images load (or show placeholder)

---

## 🎯 One-Line Commands Reference

```bash
# Development
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Build for production
npm run preview          # Preview production build

# Testing
npm test                 # Run tests
npm run test:ui          # Run tests with UI

# Code Quality
npm run lint             # Check for linting errors
npm run format           # Format code with Prettier
npm run format:check     # Check formatting

# Deployment
vercel                   # Deploy to Vercel
netlify deploy --prod    # Deploy to Netlify
```

---

## 💡 Pro Tips

1. **Fast Development**: Use `npm run dev` - it has Hot Module Replacement!
2. **Test Contact Form**: Use your own email in `VITE_RECEIVER_EMAIL`
3. **Mobile Testing**: Open http://localhost:5173 on your phone (same network)
4. **Debugging**: Check browser console (F12) for errors
5. **Performance**: Run `npm run build` and check bundle size

---

## 🎉 You're Ready!

The website is production-ready and includes:
- ✅ Beautiful, responsive design
- ✅ Smooth animations
- ✅ Working contact form (with EmailJS)
- ✅ SEO optimization
- ✅ Accessibility features
- ✅ Unit tests
- ✅ Full documentation

**Need help?** Check `README.md` or `DEPLOYMENT.md` for detailed instructions.

---

**Built with ❤️ for Maharashtra Mature Gymnastics Association**
