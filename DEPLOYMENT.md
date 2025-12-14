# Deployment Guide

This guide provides detailed instructions for deploying the Maharashtra Mature Gymnastics Association website to various hosting platforms.

## Table of Contents

- [Vercel Deployment](#vercel-deployment)
- [Netlify Deployment](#netlify-deployment)
- [GitHub Pages Deployment](#github-pages-deployment)
- [Custom Server Deployment](#custom-server-deployment)
- [Environment Variables](#environment-variables)

---

## Vercel Deployment

Vercel is the recommended platform for deploying React applications with zero configuration.

### Method 1: Deploy via CLI

1. **Install Vercel CLI globally**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy from project directory**:
   ```bash
   cd /path/to/webapp
   vercel
   ```

4. **Follow the prompts**:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **mmga-website** (or your preferred name)
   - Directory? **./** (current directory)
   - Override settings? **N**

5. **Production deployment**:
   ```bash
   vercel --prod
   ```

### Method 2: Deploy via GitHub Integration

1. **Push code to GitHub**:
   ```bash
   git remote add origin https://github.com/yourusername/mmga-website.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration

3. **Configure build settings** (auto-detected):
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Add environment variables**:
   - Go to Project Settings → Environment Variables
   - Add the following variables:
     ```
     VITE_EMAILJS_SERVICE_ID=your_service_id
     VITE_EMAILJS_TEMPLATE_ID=your_template_id
     VITE_EMAILJS_PUBLIC_KEY=your_public_key
     VITE_RECEIVER_EMAIL=info@mmga.example.com
     ```

5. **Deploy**:
   - Click "Deploy"
   - Your site will be live at `https://your-project.vercel.app`

### Custom Domain on Vercel

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Vercel automatically provisions SSL certificate

---

## Netlify Deployment

Netlify offers easy deployment with automatic HTTPS and continuous deployment.

### Method 1: Deploy via CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Initialize Netlify in your project**:
   ```bash
   cd /path/to/webapp
   netlify init
   ```

4. **Follow the prompts**:
   - Create & configure a new site
   - Choose your team
   - Site name: **mmga-website**
   - Build command: `npm run build`
   - Deploy directory: `dist`

5. **Deploy**:
   ```bash
   npm run build
   netlify deploy --prod
   ```

### Method 2: Deploy via GitHub Integration

1. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/yourusername/mmga-website.git
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose GitHub and authorize
   - Select your repository

3. **Configure build settings**:
   - Branch to deploy: **main**
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **Add environment variables**:
   - Go to Site Settings → Build & deploy → Environment
   - Add environment variables:
     ```
     VITE_EMAILJS_SERVICE_ID=your_service_id
     VITE_EMAILJS_TEMPLATE_ID=your_template_id
     VITE_EMAILJS_PUBLIC_KEY=your_public_key
     VITE_RECEIVER_EMAIL=info@mmga.example.com
     ```

5. **Deploy**:
   - Netlify automatically builds and deploys
   - Site will be live at `https://your-site-name.netlify.app`

### Netlify.toml Configuration (Optional)

Create `netlify.toml` in project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

---

## GitHub Pages Deployment

GitHub Pages is free for public repositories.

### Setup

1. **Install gh-pages package**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update vite.config.ts**:
   ```typescript
   import { defineConfig } from 'vite';
   import react from '@vitejs/plugin-react';

   export default defineConfig({
     plugins: [react()],
     base: '/mmga-website/', // Replace with your repository name
   });
   ```

3. **Add deploy script to package.json**:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. **Configure GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: **gh-pages branch**
   - Your site will be at `https://username.github.io/mmga-website/`

### Note on Environment Variables

GitHub Pages doesn't support environment variables at runtime. You have two options:

1. **Build-time variables**: Include them in build process (not recommended for sensitive data)
2. **Use a backend**: Set up a simple serverless function for email handling

---

## Custom Server Deployment

Deploy to any server with Node.js support.

### Build for Production

```bash
npm run build
```

This creates a `dist/` folder with:
- `index.html`
- `assets/` (JS, CSS, images)

### Serve with Static Server

1. **Install serve globally**:
   ```bash
   npm install -g serve
   ```

2. **Serve the dist folder**:
   ```bash
   serve -s dist -l 3000
   ```

### Nginx Configuration

Example `nginx.conf`:

```nginx
server {
    listen 80;
    server_name mmga.example.com;

    root /var/www/mmga-website/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Apache Configuration

Example `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

---

## Environment Variables

All deployment platforms need these environment variables configured:

### Required Variables

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
VITE_RECEIVER_EMAIL=info@mmga.example.com
```

### How to Get EmailJS Credentials

1. **Service ID**:
   - EmailJS Dashboard → Email Services
   - Copy Service ID of your configured service

2. **Template ID**:
   - EmailJS Dashboard → Email Templates
   - Copy Template ID of your template

3. **Public Key**:
   - EmailJS Dashboard → Account → General
   - Copy Public Key

### Security Best Practices

- ✅ Never commit `.env` file to git
- ✅ Use different EmailJS accounts for dev/prod
- ✅ Restrict EmailJS public key usage to your domain
- ✅ Monitor EmailJS usage to detect abuse
- ✅ Enable reCAPTCHA on EmailJS if needed

---

## Post-Deployment Checklist

After deploying to any platform:

- [ ] Test contact form submission
- [ ] Verify email delivery to correct address
- [ ] Check all images load correctly
- [ ] Test responsive design on mobile devices
- [ ] Test smooth scrolling navigation
- [ ] Verify all links work
- [ ] Check SEO meta tags
- [ ] Test social media sharing
- [ ] Verify HTTPS is enabled
- [ ] Set up custom domain (if applicable)
- [ ] Configure DNS records
- [ ] Test page load speed
- [ ] Set up analytics (Google Analytics, etc.)

---

## Troubleshooting

### Build Fails

- Check Node.js version (v18+ required)
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for TypeScript errors: `npm run build`

### Environment Variables Not Working

- Ensure variable names start with `VITE_`
- Restart dev server after changing `.env`
- For production, set variables in hosting platform dashboard
- Variables are embedded at build time, not runtime

### Images Not Loading

- Check image paths (should be `/images/filename.jpg`)
- Verify images exist in `public/images/` folder
- Check browser console for 404 errors

### Contact Form Not Working

- Verify all EmailJS environment variables are set
- Check EmailJS dashboard for failed requests
- Verify email service is connected in EmailJS
- Check browser console for errors

### 404 on Refresh

- Configure server to serve `index.html` for all routes
- For Netlify: Add `_redirects` file or `netlify.toml`
- For Vercel: Automatic configuration
- For Apache: Use `.htaccess` redirect rules

---

## Support

For deployment issues:
- Check hosting platform documentation
- Review build logs for errors
- Contact hosting platform support
- Email: info@mmga.example.com

---

**Last Updated**: 2024
