# 🚀 GitHub Pages Deployment Guide

## 📋 Prerequisites
✅ GitHub account
✅ Git repository initialized (Done!)
✅ gh-pages package installed (Done!)
✅ Package.json configured (Done!)

## 🔧 Step-by-Step Deployment

### Step 1: Update Homepage URL
1. Open `package.json`
2. Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username in:
   ```json
   "homepage": "https://YOUR_GITHUB_USERNAME.github.io/apple-inspired-website"
   ```

### Step 2: Create GitHub Repository
1. Go to [GitHub.com](https://github.com)
2. Click "+" → "New repository"
3. Repository name: `apple-inspired-website`
4. Make it **Public** (required for free GitHub Pages)
5. Don't initialize with README (we have existing code)
6. Click "Create repository"

### Step 3: Connect Local Repository to GitHub
```powershell
# Add all changes
git add .

# Commit changes
git commit -m "Initial commit: Apple-inspired website with Srikanth logo and Profile_Iron_Man image"

# Add remote origin (replace YOUR_GITHUB_USERNAME)
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/apple-inspired-website.git

# Push to main branch
git branch -M main
git push -u origin main
```

### Step 4: Deploy to GitHub Pages
```powershell
# Deploy to GitHub Pages
npm run deploy
```

### Step 5: Configure GitHub Pages Settings
1. Go to your GitHub repository
2. Click "Settings" tab
3. Scroll to "Pages" in the left sidebar
4. Source should be set to "Deploy from a branch"
5. Branch should be "gh-pages" 
6. Folder should be "/ (root)"
7. Click "Save"

## 🌐 Your Website URLs
- **Repository**: `https://github.com/YOUR_GITHUB_USERNAME/apple-inspired-website`
- **Live Website**: `https://YOUR_GITHUB_USERNAME.github.io/apple-inspired-website`

## 🔄 Future Updates
To update your deployed website:
```powershell
# Make your changes, then:
git add .
git commit -m "Update: description of changes"
git push origin main
npm run deploy
```

## ✨ What's Included in Your Deployment
- ✅ Glossy "Srikanth" logo
- ✅ Profile_Iron_Man image in contact section  
- ✅ URL Shortener functionality
- ✅ Weather widget
- ✅ Movies search
- ✅ Responsive design
- ✅ Apple-inspired glassmorphism UI
- ✅ Smooth animations with Framer Motion

## 🛠️ Package.json Configuration Added
```json
{
  "homepage": "https://YOUR_GITHUB_USERNAME.github.io/apple-inspired-website",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  },
  "devDependencies": {
    "gh-pages": "^6.1.1"
  }
}
```

## 💡 Tips
- GitHub Pages may take 5-10 minutes to update after deployment
- Always test locally with `npm start` before deploying
- Free GitHub Pages requires public repositories
- Your site automatically rebuilds when you run `npm run deploy`

## 🚨 Troubleshooting
- If deployment fails, check your GitHub username in homepage URL
- Ensure repository is public for free GitHub Pages
- Make sure you've pushed code to main branch first
- Wait a few minutes for GitHub Pages to process changes

## 🎉 Ready to Deploy!
Follow the steps above and your Apple-inspired website will be live on GitHub Pages for free!
