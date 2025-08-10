# Deployment Guide

## 🚀 Complete Deployment Setup

### Step 1: Create GitHub Repository

1. **Go to GitHub.com** and log in to your account
2. **Click "New repository"** (green button or + icon)
3. **Repository settings**:
   - Repository name: `car-dealership`
   - Description: `Car dealership website with admin dashboard`
   - Visibility: Public (or Private if preferred)
   - ✅ Add a README file: **UNCHECK** (we already have one)
   - ✅ Add .gitignore: **UNCHECK** (we already have one)
   - ✅ Choose a license: **UNCHECK** (optional)

4. **Click "Create repository"**

### Step 2: Push Code to GitHub

Open terminal in your project folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Car dealership website"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/car-dealership.git

# Push to GitHub
git push -u origin main
```

### Step 3: Deploy Backend to Railway

1. **Go to [Railway.app](https://railway.app/)**
2. **Sign up/Login** with GitHub
3. **Click "New Project"**
4. **Select "Deploy from GitHub repo"**
5. **Choose your `car-dealership` repository**
6. **Railway will auto-detect and deploy**

#### Configure Backend Environment Variables:
In Railway dashboard, add these variables:
```
DATABASE_URL=postgresql://username:password@hostname:port/database
JWT_SECRET=your_secure_jwt_secret_here
NODE_ENV=production
PORT=3000
CLIENT_URL=https://your-vercel-url.vercel.app
```

#### Set up Database:
1. **Add PostgreSQL service** in Railway
2. **Copy the DATABASE_URL** from Railway PostgreSQL service
3. **Update the DATABASE_URL** environment variable
4. **Deploy migrations**:
   - In Railway terminal or locally with production DATABASE_URL:
   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```

### Step 4: Deploy Frontend to Vercel

1. **Go to [Vercel.com](https://vercel.com/)**
2. **Sign up/Login** with GitHub
3. **Click "New Project"**
4. **Import your `car-dealership` repository**
5. **Configure project**:
   - Framework Preset: **Next.js**
   - Root Directory: **client**
   - Build Command: `npm run build`
   - Install Command: `npm install`

#### Configure Frontend Environment Variables:
In Vercel dashboard, add these variables:
```
NEXT_PUBLIC_API_URL=https://your-railway-backend-url.railway.app
NEXT_PUBLIC_SITE_URL=https://your-vercel-url.vercel.app
```

6. **Click "Deploy"**

### Step 5: Final Configuration

1. **Update Backend CORS**:
   - Add your Vercel URL to allowed origins in server CORS configuration

2. **Update Frontend API URL**:
   - Make sure `NEXT_PUBLIC_API_URL` points to your Railway backend URL

3. **Test the Application**:
   - Visit your Vercel URL
   - Test admin login: admin@autodeal.com / admin123
   - Verify all features work

### Step 6: Custom Domain (Optional)

#### For Vercel (Frontend):
1. Go to Vercel dashboard → Your project → Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed

#### For Railway (Backend):
1. Go to Railway dashboard → Your service → Settings → Networking
2. Add custom domain
3. Configure DNS records as instructed

## 🔧 Production Checklist

- [ ] Change default admin password
- [ ] Set strong JWT_SECRET
- [ ] Configure proper CORS origins
- [ ] Set up SSL certificates (automatic with Vercel/Railway)
- [ ] Configure email service for notifications
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy for database
- [ ] Add Google Analytics or similar
- [ ] Optimize images and performance
- [ ] Test all functionality in production

## 🚨 Important Security Notes

1. **Change Default Credentials**: Update admin password immediately
2. **Environment Variables**: Never commit .env files to GitHub
3. **Database Security**: Use strong passwords and restrict access
4. **HTTPS Only**: Ensure all traffic uses HTTPS in production
5. **Regular Updates**: Keep dependencies updated

## 📞 Support

If you encounter issues during deployment:
1. Check Vercel/Railway logs for error messages
2. Verify all environment variables are set correctly
3. Ensure database migrations ran successfully
4. Check CORS configuration for API calls

Your car dealership website will be live and accessible worldwide! 🌍
