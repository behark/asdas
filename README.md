# Car Dealership Website

A comprehensive car dealership website with public inventory viewing and admin management system.

## 🚀 Live Demo
- **Website**: [Your Vercel URL will go here]
- **Admin Dashboard**: [Your Vercel URL]/admin
- **Admin Login**: admin@autodeal.com / admin123

## 🌟 Features

### Public Website
- **Home Page**: Featured cars, quick search, promotions, testimonials
- **Inventory**: Dynamic car listings with advanced filters
- **Car Details**: Gallery, specs, financing calculator, test drive booking
- **Sell Your Car**: Valuation form with image upload
- **Financing**: Loan calculator and financing options
- **About**: Team information and company details
- **Contact**: Contact form and location map
- **Blog**: News and articles with individual post pages
- **Testimonials**: Customer reviews and ratings

### Admin Dashboard
- **Dashboard**: Overview stats and recent leads
- **Car Management**: Add, edit, and manage car inventory
- **Media Manager**: Upload and organize images/videos
- **Page Management**: Edit content for static pages
- **Blog Management**: Create and manage blog posts
- **Testimonials**: Manage customer reviews
- **User Management**: Manage admin users and roles
- **Settings**: Site configuration and customization## Technology Stack

### Frontend (Client)
- **Framework**: Next.js 14 with React 18
- **Styling**: Tailwind CSS
- **UI Components**: Headless UI
- **Forms**: React Hook Form with Zod validation
- **State Management**: React Query (TanStack Query)
- **Image Optimization**: Next.js Image component

### Backend (Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT tokens
- **File Upload**: Multer with image processing
- **Email**: Nodemailer

### Database Schema
- **users**: Admin users and roles
- **cars**: Vehicle inventory with specs
- **car_features**: Available car features
- **car_feature_map**: Many-to-many relationship
- **media**: File management for images/videos
- **pages**: Editable page content
- **blog**: Blog posts and articles
- **testimonials**: Customer reviews
- **settings**: Site configuration

## Project Structure

```
car-dealership/
├── client/                 # Next.js frontend
│   ├── components/         # Reusable components
│   ├── pages/             # Public and admin pages
│   ├── public/            # Static assets
│   ├── styles/            # Global styles
│   └── utils/             # Helper functions
├── server/                # Express.js backend
│   ├── controllers/       # Route handlers
│   ├── middleware/        # Custom middleware
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── uploads/          # File upload directory
│   └── utils/            # Server utilities
├── database/             # Database setup
│   ├── migrations/       # Database migrations
│   └── seeds/           # Sample data
└── docs/                # Documentation
```

## Getting Started

### Prerequisites
- **Node.js 18+** - [Download from nodejs.org](https://nodejs.org/)
- **PostgreSQL 12+** - [Download from postgresql.org](https://www.postgresql.org/download/)
- **npm** (comes with Node.js) or yarn

### Installation

1. **Install Node.js**:
   - Download and install Node.js from [https://nodejs.org/](https://nodejs.org/)
   - Restart your terminal after installation
   - Verify installation: `node --version` and `npm --version`

2. **Install PostgreSQL**:
   - Download and install PostgreSQL from [https://www.postgresql.org/download/](https://www.postgresql.org/download/)
   - Remember the password you set for the `postgres` user
   - Create a new database called `car_dealership`

3. **Install project dependencies**:
   ```bash
   npm run install:all
   ```

2. **Set up environment variables**:
   - Copy `.env.example` to `.env` in both `client/` and `server/` directories
   - Update database connection details and other configuration

3. **Set up database**:
   ```bash
   cd server
   npx prisma migrate dev
   npx prisma db seed
   ```

4. **Start development servers**:
   ```bash
   npm run dev
   ```

   This starts both frontend (http://localhost:3000) and backend (http://localhost:5000)

### Build for Production

```bash
npm run build
npm start
```

## API Endpoints

### Public API
- `GET /api/cars` - Get car inventory with filters
- `GET /api/cars/:id` - Get car details
- `POST /api/leads` - Submit car valuation or inquiry
- `GET /api/blog` - Get blog posts
- `GET /api/testimonials` - Get testimonials

### Admin API
- `POST /api/auth/login` - Admin login
- `GET /api/admin/dashboard` - Dashboard stats
- `POST /api/admin/cars` - Add new car
- `PUT /api/admin/cars/:id` - Update car
- `POST /api/admin/media` - Upload media
- `GET /api/admin/users` - Manage users

## Environment Variables

### Client (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Server (.env)
```
DATABASE_URL="postgresql://username:password@localhost:5432/car_dealership"
JWT_SECRET=your_jwt_secret_here
PORT=5000
UPLOAD_DIR=./uploads
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes and test
4. Submit a pull request

## License

MIT License - see LICENSE file for details
