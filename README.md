<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1kL3ggK8TyOaiymkcdxOx5fuTljxGR2H1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to Vercel (Free Tier)

This app is configured to deploy on Vercel's free tier with no costs.

### Quick Deploy

1. **Push your code to GitHub** (if not already done)

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "Add New Project"
   - Import your repository

3. **Configure Environment Variables:**
   - In the Vercel project settings, go to "Environment Variables"
   - Add `GEMINI_API_KEY` with your Gemini API key value
   - Make sure it's available for "Production", "Preview", and "Development"

4. **Deploy:**
   - Vercel will automatically detect the Vite framework
   - Click "Deploy" and wait for the build to complete

### Manual Deploy (via CLI)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login and deploy:
   ```bash
   vercel login
   vercel
   ```

3. Set environment variable:
   ```bash
   vercel env add GEMINI_API_KEY
   ```

### Important Notes

- **Free Tier Limits:** Vercel's free tier (Hobby plan) includes:
  - Unlimited static site deployments
  - 100GB bandwidth per month
  - Automatic HTTPS
  - No credit card required
  
- **API Key Security:** Since this is a client-side app, your Gemini API key will be visible in the browser. Consider:
  - Using Vercel's serverless functions as a proxy (requires Pro plan)
  - Or using Google's API key restrictions in Google Cloud Console to limit usage

- **Build Output:** The app builds to the `dist` directory, which Vercel automatically serves
