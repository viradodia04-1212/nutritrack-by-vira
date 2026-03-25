# 🚀 Deploy NutriTrack — Step by Step Guide
**By Vira Lunagaria**

---

## What You're Getting
After these steps your app will be live at a URL like:
`https://nutritrack-by-vira.vercel.app`

When you share this link on WhatsApp it will show:
- ✅ "NutriTrack by Vira Lunagaria" as the title
- ✅ Your branded description
- ✅ Your custom preview image
- ❌ Zero Claude branding. Zero Anthropic logo.

---

## Step 1 — Install Node.js (one time only)
1. Go to https://nodejs.org
2. Download the **LTS version**
3. Install it (just click Next → Next → Install)
4. Done ✅

---

## Step 2 — Create a GitHub account (one time only)
1. Go to https://github.com
2. Sign up for a free account
3. Done ✅

---

## Step 3 — Upload the project to GitHub
1. Go to https://github.com/new
2. Repository name: `nutritrack-by-vira`
3. Keep it **Public**
4. Click **Create repository**
5. On the next page, click **uploading an existing file**
6. Drag and drop the entire `nutritrack` folder contents
7. Click **Commit changes**
8. Done ✅

---

## Step 4 — Deploy on Vercel (free)
1. Go to https://vercel.com
2. Click **Sign Up** → choose **Continue with GitHub**
3. Click **Add New Project**
4. Select your `nutritrack-by-vira` repository
5. Vercel auto-detects Vite — just click **Deploy**
6. Wait ~60 seconds
7. 🎉 Your app is LIVE!

---

## Step 5 — Custom Domain (optional but powerful)
1. Buy `nutritrackbyvira.com` on GoDaddy/Namecheap (~₹800/yr)
2. In Vercel → your project → **Settings → Domains**
3. Add your domain
4. Follow the DNS instructions (takes 10 mins)
5. Now your link is: `nutritrackbyvira.com` 💪

---

## Step 6 — Add Your Anthropic API Key (for AI Coach)
The AI Coach needs your API key to work on your own domain:

1. Go to https://console.anthropic.com
2. Click **API Keys → Create Key**
3. Copy the key (starts with `sk-ant-...`)
4. In Vercel → your project → **Settings → Environment Variables**
5. Add: `VITE_ANTHROPIC_KEY` = your key
6. Redeploy

> ⚠️ Keep your API key private. Never share it publicly.

---

## WhatsApp Preview — After Deploying

When you share your link on WhatsApp it will show:

```
🥗 NutriTrack by Vira Lunagaria
Your personal nutrition coach. Track meals,
macros & calories. Get daily WhatsApp summaries.
[nutritrackbyvira.com]
```

**Zero Claude. 100% Your Brand.** 🔥

---

## Updating the App in Future

Whenever you want to make changes:
1. Edit the files
2. Upload new versions to GitHub (same repo)
3. Vercel auto-deploys in ~60 seconds
4. Done ✅

---

## Your Links After Deployment

| What | Link |
|------|------|
| Live App | https://nutritrack-by-vira.vercel.app |
| Share with clients | Send the link on WhatsApp |
| Custom domain | https://nutritrackbyvira.com (optional) |

---

*NutriTrack — Built and owned by Vira Lunagaria 💚*
