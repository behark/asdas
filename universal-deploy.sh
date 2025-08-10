#!/bin/bash

# 🚗 Car Dealership - Universal Deployment Script
# This script helps deploy to various platforms

echo "🚗 Car Dealership Universal Deployment"
echo "======================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "📥 Please install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Install dependencies if not already installed
if [ ! -d "client/node_modules" ] || [ ! -d "server/node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm run install:all
fi

echo ""
echo "🚀 Choose deployment option:"
echo "1. 🐳 Docker (Local deployment)"
echo "2. 📦 Create deployment package"
echo "3. 🌐 Deploy to Netlify"
echo "4. 🚂 Deploy to Railway"
echo "5. 🔵 Deploy to Vercel"
echo ""

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo "🐳 Starting Docker deployment..."
        if command -v docker &> /dev/null; then
            docker-compose up --build
        else
            echo "❌ Docker not found. Please install Docker first."
        fi
        ;;
    2)
        echo "📦 Creating deployment package..."
        mkdir -p dist
        
        # Build frontend
        cd client
        npm run build
        cd ..
        
        # Create package
        tar -czf dist/car-dealership-$(date +%Y%m%d).tar.gz \
            --exclude=node_modules \
            --exclude=.git \
            --exclude=dist \
            .
        
        echo "✅ Package created: dist/car-dealership-$(date +%Y%m%d).tar.gz"
        echo "📤 Upload this file to your hosting provider"
        ;;
    3)
        echo "🌐 Preparing for Netlify deployment..."
        cd client
        npm run build
        echo "✅ Build complete!"
        echo "📤 Upload the 'client/out' folder to Netlify"
        echo "🔗 Or drag the 'client' folder to netlify.com"
        ;;
    4)
        echo "🚂 Instructions for Railway deployment:"
        echo "1. Go to https://railway.app/"
        echo "2. Login with GitHub"
        echo "3. Create new project from GitHub repo"
        echo "4. Add PostgreSQL service"
        echo "5. Set environment variables"
        ;;
    5)
        echo "🔵 Instructions for Vercel deployment:"
        echo "1. Go to https://vercel.com/"
        echo "2. Import your GitHub repository"
        echo "3. Set root directory to 'client'"
        echo "4. Deploy!"
        ;;
    *)
        echo "❌ Invalid choice!"
        exit 1
        ;;
esac
