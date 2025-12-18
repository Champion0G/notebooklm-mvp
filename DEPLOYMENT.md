# 🚀 Deployment Guide

## Quick Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications and is made by the creators of Next.js.

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate.

### Step 3: Deploy

```bash
vercel
```

Answer the prompts:
- **Set up and deploy?** Yes
- **Which scope?** Select your account
- **Link to existing project?** No
- **Project name?** notebooklm-mvp (or your preferred name)
- **Directory?** ./ (press Enter)
- **Override settings?** No

### Step 4: Add Environment Variable

After deployment, add your Gemini API key:

```bash
vercel env add GEMINI_API_KEY
```

Paste your API key when prompted.

Select:
- **Production:** Yes
- **Preview:** Yes  
- **Development:** Yes

### Step 5: Redeploy with Environment Variable

```bash
vercel --prod
```

### Step 6: Get Your Demo Link

Vercel will provide you with a URL like:
```
https://notebooklm-mvp-xxxxx.vercel.app
```

Copy this link and add it to your README.md!

---

## Alternative: Deploy to Netlify

### Step 1: Install Netlify CLI

```bash
npm install -g netlify-cli
```

### Step 2: Build Your Project

```bash
npm run build
```

### Step 3: Deploy

```bash
netlify deploy --prod
```

### Step 4: Add Environment Variables

Go to your Netlify dashboard:
1. Select your site
2. Go to Site settings > Environment variables
3. Add `GEMINI_API_KEY` with your API key

---

## Alternative: Deploy to Railway

### Step 1: Install Railway CLI

```bash
npm install -g @railway/cli
```

### Step 2: Login

```bash
railway login
```

### Step 3: Initialize and Deploy

```bash
railway init
railway up
```

### Step 4: Add Environment Variable

```bash
railway variables set GEMINI_API_KEY=your_api_key_here
```

---

## After Deployment

1. **Test Your Deployed App**
   - Visit the demo URL
   - Upload a PDF
   - Load YouTube videos
   - Test the chat
   - Verify audio works
   - Check video summaries

2. **Update README.md**
   - Replace `[Your Deployed URL Here]` with your actual demo link
   - Add your name in the Developer section

3. **Commit and Push to GitHub**
   ```bash
   git add README.md
   git commit -m "Add demo link"
   git push origin main
   ```

4. **Send Submission Email**
   - To: parth@markaroo.co.uk
   - Subject: AI and full stack Intern Application – [Your Name]
   - Include demo link and GitHub repo link
   - Attach CV

---

## Troubleshooting Deployment Issues

### Build Fails

**Error:** Module not found
```bash
# Ensure all dependencies are installed
npm install
npm run build
```

### Environment Variables Not Working

**Vercel:**
```bash
vercel env pull
vercel --prod
```

**Netlify:**
- Check Site settings > Environment variables
- Redeploy the site

### API Routes 404

Make sure your deployment platform supports Next.js API routes:
- ✅ Vercel (full support)
- ✅ Netlify (with Next.js plugin)
- ✅ Railway (full support)

---

## Need Help?

If you encounter issues:
1. Check the deployment platform's logs
2. Verify environment variables are set correctly
3. Ensure the build completes successfully locally first
4. Check that `.env.local` is in `.gitignore` (it should be)

Good luck with your deployment! 🚀
