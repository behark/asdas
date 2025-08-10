# Quick Setup Guide

## 🚀 Getting Started

### Step 1: Install Required Software

1. **Install Node.js** (Required for both client and server)
   - Go to [https://nodejs.org/](https://nodejs.org/)
   - Download the LTS version (recommended)
   - Run the installer and follow the prompts
   - Restart your terminal/command prompt

2. **Install PostgreSQL** (Required for database)
   - Go to [https://www.postgresql.org/download/](https://www.postgresql.org/download/)
   - Download and install PostgreSQL
   - During installation, remember the password for the `postgres` user
   - Default port is usually 5432

### Step 2: Verify Installation

Open a new terminal/command prompt and run:
```bash
node --version    # Should show v18+ or higher
npm --version     # Should show npm version
psql --version    # Should show PostgreSQL version
```

### Step 3: Install Project Dependencies

```bash
# Install all dependencies (client + server)
npm run install:all
```

### Step 4: Set Up Database

1. **Create Database**:
   ```bash
   # Connect to PostgreSQL (enter password when prompted)
   psql -U postgres
   
   # Create database
   CREATE DATABASE car_dealership;
   
   # Exit PostgreSQL
   \q
   ```

2. **Configure Environment Variables**:
   ```bash
   # Copy environment templates
   cp server/.env.example server/.env
   cp client/.env.local.example client/.env.local
   ```

3. **Update Database Connection** in `server/.env`:
   ```
   DATABASE_URL="postgresql://postgres:your_password@localhost:5432/car_dealership"
   ```

4. **Run Database Setup**:
   ```bash
   cd server
   npx prisma migrate dev
   npx prisma db seed
   ```

### Step 5: Start Development

```bash
# Start both client and server
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Admin Login**: admin@autodeal.com / admin123

### Step 6: Access Admin Dashboard

1. Go to http://localhost:3000/admin
2. Login with: admin@autodeal.com / admin123
3. Start managing cars, blog posts, and content!

## 🔧 Troubleshooting

### Common Issues:

1. **"npm is not recognized"**
   - Node.js is not installed or not in PATH
   - Restart terminal after installing Node.js

2. **Database connection errors**
   - Check PostgreSQL is running
   - Verify username/password in .env file
   - Ensure database "car_dealership" exists

3. **Port already in use**
   - Change PORT in server/.env to different number
   - Or stop other applications using ports 3000/5000

### Need Help?
- Check the full README.md for detailed documentation
- Ensure all prerequisites are properly installed
- Verify environment variables are correctly set
