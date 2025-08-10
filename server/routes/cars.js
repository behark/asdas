const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();

const prisma = new PrismaClient();

// GET /api/cars - Get cars with filters
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      make,
      model,
      yearMin,
      yearMax,
      priceMin,
      priceMax,
      mileageMax,
      fuelType,
      transmission,
      bodyStyle,
      color,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Build where clause
    const where = {
      status: 'AVAILABLE'
    };

    if (make) where.make = { contains: make, mode: 'insensitive' };
    if (model) where.model = { contains: model, mode: 'insensitive' };
    if (yearMin || yearMax) {
      where.year = {};
      if (yearMin) where.year.gte = parseInt(yearMin);
      if (yearMax) where.year.lte = parseInt(yearMax);
    }
    if (priceMin || priceMax) {
      where.price = {};
      if (priceMin) where.price.gte = parseFloat(priceMin);
      if (priceMax) where.price.lte = parseFloat(priceMax);
    }
    if (mileageMax) where.mileage = { lte: parseInt(mileageMax) };
    if (fuelType) where.fuelType = fuelType;
    if (transmission) where.transmission = { contains: transmission, mode: 'insensitive' };
    if (bodyStyle) where.bodyStyle = { contains: bodyStyle, mode: 'insensitive' };
    if (color) where.color = { contains: color, mode: 'insensitive' };

    // Build orderBy
    const orderBy = {};
    orderBy[sortBy] = sortOrder;

    const [cars, total] = await Promise.all([
      prisma.car.findMany({
        where,
        skip,
        take,
        orderBy,
        include: {
          media: {
            where: { fileType: 'IMAGE' },
            take: 1,
            orderBy: { createdAt: 'asc' }
          },
          features: {
            include: {
              feature: true
            }
          }
        }
      }),
      prisma.car.count({ where })
    ]);

    const totalPages = Math.ceil(total / take);

    res.json({
      cars: cars.map(car => ({
        ...car,
        price: parseFloat(car.price),
        primaryImage: car.media[0]?.filePath || null,
        features: car.features.map(f => f.feature.name)
      })),
      pagination: {
        page: parseInt(page),
        limit: take,
        total,
        totalPages,
        hasNext: parseInt(page) < totalPages,
        hasPrev: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.error('Error fetching cars:', error);
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
});

// GET /api/cars/:id - Get single car details
router.get('/:id', async (req, res) => {
  try {
    const carId = parseInt(req.params.id);

    const car = await prisma.car.findUnique({
      where: { id: carId },
      include: {
        media: {
          orderBy: { createdAt: 'asc' }
        },
        features: {
          include: {
            feature: true
          }
        }
      }
    });

    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }

    res.json({
      ...car,
      price: parseFloat(car.price),
      images: car.media.filter(m => m.fileType === 'IMAGE').map(m => m.filePath),
      videos: car.media.filter(m => m.fileType === 'VIDEO').map(m => m.filePath),
      features: car.features.map(f => f.feature.name)
    });
  } catch (error) {
    console.error('Error fetching car:', error);
    res.status(500).json({ error: 'Failed to fetch car details' });
  }
});

// GET /api/cars/makes/distinct - Get unique makes
router.get('/makes/distinct', async (req, res) => {
  try {
    const makes = await prisma.car.findMany({
      distinct: ['make'],
      select: { make: true },
      where: { status: 'AVAILABLE' },
      orderBy: { make: 'asc' }
    });

    res.json(makes.map(m => m.make));
  } catch (error) {
    console.error('Error fetching makes:', error);
    res.status(500).json({ error: 'Failed to fetch car makes' });
  }
});

// GET /api/cars/models/:make - Get models for a specific make
router.get('/models/:make', async (req, res) => {
  try {
    const { make } = req.params;

    const models = await prisma.car.findMany({
      distinct: ['model'],
      select: { model: true },
      where: { 
        make: { equals: make, mode: 'insensitive' },
        status: 'AVAILABLE' 
      },
      orderBy: { model: 'asc' }
    });

    res.json(models.map(m => m.model));
  } catch (error) {
    console.error('Error fetching models:', error);
    res.status(500).json({ error: 'Failed to fetch car models' });
  }
});

module.exports = router;
