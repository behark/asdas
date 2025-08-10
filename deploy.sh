#!/bin/bash

# Car Dealership Website - Quick Deploy Script
# This script helps you deploy the application to GitHub, Railway, and Vercel

echo "🚗 Car Dealership Website - Deployment Script"
echo "=============================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📂 Initializing Git repository..."
    git init
fi

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ GitHub username is required!"
    exit 1
fi

echo ""
echo "🔧 Setting up Git repository..."

# Add all files
git add .

# Commit if there are changes
if git diff --staged --quiet; then
    echo "ℹ️  No changes to commit"
else
    git commit -m "Initial commit: Car dealership website with admin dashboard"
    echo "✅ Files committed to git"
fi

# Add remote if it doesn't exist
if ! git remote | grep -q origin; then
    git remote add origin https://github.com/$GITHUB_USERNAME/car-dealership.git
    echo "✅ Added GitHub remote"
fi

echo ""
echo "📤 Pushing to GitHub..."
echo "If the repository doesn't exist, create it at: https://github.com/new"
echo "Repository name: car-dealership"
echo ""

# Push to GitHub
if git push -u origin main; then
    echo "✅ Successfully pushed to GitHub!"
else
    echo "❌ Failed to push to GitHub. Make sure the repository exists."
    echo "Create it at: https://github.com/new"
    exit 1
fi

echo ""
echo "🚀 Next Steps for Deployment:"
echo ""
echo "1. 📊 Deploy Backend (Railway):"
echo "   • Go to https://railway.app/"
echo "   • Login with GitHub"
echo "   • Click 'New Project' → 'Deploy from GitHub repo'"
echo "   • Select: $GITHUB_USERNAME/car-dealership"
echo "   • Add PostgreSQL service"
echo "   • Set environment variables (see DEPLOYMENT.md)"
echo ""
echo "2. 🌐 Deploy Frontend (Vercel):"
echo "   • Go to https://vercel.com/"
echo "   • Login with GitHub"
echo "   • Click 'New Project'"
echo "   • Import: $GITHUB_USERNAME/car-dealership"
echo "   • Root Directory: 'client'"
echo "   • Set environment variables (see DEPLOYMENT.md)"
echo ""
echo "3. 🔧 Configure Environment Variables:"
echo "   • Backend: DATABASE_URL, JWT_SECRET, CLIENT_URL"
echo "   • Frontend: NEXT_PUBLIC_API_URL, NEXT_PUBLIC_SITE_URL"
echo ""
echo "4. 🗄️  Run Database Setup:"
echo "   • npx prisma migrate deploy"
echo "   • npx prisma db seed"
echo ""
echo "📋 For detailed instructions, see: DEPLOYMENT.md"
echo ""
echo "🎉 Your code is now on GitHub!"
echo "Repository: https://github.com/$GITHUB_USERNAME/car-dealership"
