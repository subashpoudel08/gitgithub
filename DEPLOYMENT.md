# 🚀 Deploying to Vercel

This guide will help you deploy your Git Learning Platform to Vercel.

## Prerequisites

1. **Git Repository**: Your project should be in a Git repository (GitHub, GitLab, or Bitbucket)
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)

## Method 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push to Git Repository
```bash
# Initialize Git if not already done
git init
git add .
git commit -m "Initial commit: Git Learning Platform"

# Push to your repository (GitHub, GitLab, or Bitbucket)
git remote add origin <your-repository-url>
git push -u origin main
```

### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your Git repository
4. Vercel will automatically detect it's a static site
5. Click "Deploy"

### Step 3: Configure Environment Variables (Optional)
If you plan to use Supabase for the notebook feature:
1. Go to your project settings in Vercel
2. Navigate to "Environment Variables"
3. Add:
   - `SUPABASE_URL`: Your Supabase project URL
   - `SUPABASE_ANON_KEY`: Your Supabase anonymous key

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy
```bash
vercel
```

Follow the prompts to configure your deployment.

## Method 3: Deploy via GitHub Integration

1. Connect your GitHub account to Vercel
2. Select your repository
3. Vercel will automatically deploy on every push to main branch

## Post-Deployment

### Custom Domain (Optional)
1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Configure DNS settings as instructed

### Environment Variables for Supabase
If you want to use Supabase for the notebook feature:

1. **Update `js/notebook.js`**:
```javascript
// Replace these lines in js/notebook.js
this.supabaseUrl = process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL';
this.supabaseKey = process.env.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';
```

2. **Add Environment Variables in Vercel**:
   - Go to Project Settings → Environment Variables
   - Add `SUPABASE_URL` and `SUPABASE_ANON_KEY`

## Troubleshooting

### Common Issues

1. **404 Errors**: Make sure all file paths are correct and `vercel.json` is properly configured
2. **JavaScript Errors**: Check browser console for any script loading issues
3. **Styling Issues**: Ensure Tailwind CSS is loading properly

### Performance Optimization

The `vercel.json` file includes:
- Static file caching for better performance
- Proper routing for all HTML files
- Optimized build configuration

## Monitoring

After deployment, you can:
- Monitor performance in Vercel Analytics
- Check deployment logs
- Set up alerts for downtime

## Next Steps

1. Test all functionality on the live site
2. Set up Supabase integration if needed
3. Configure custom domain if desired
4. Share your learning platform with others!

---

**Your Git Learning Platform will be live at**: `https://your-project-name.vercel.app`
