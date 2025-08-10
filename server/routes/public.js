const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();

const prisma = new PrismaClient();

// GET /api/blog - Get blog posts
router.get('/blog', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const [posts, total] = await Promise.all([
      prisma.blog.findMany({
        where: { published: true },
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: { name: true }
          },
          featuredImage: true
        }
      }),
      prisma.blog.count({ where: { published: true } })
    ]);

    const totalPages = Math.ceil(total / take);

    res.json({
      posts: posts.map(post => ({
        ...post,
        author: post.author.name,
        featuredImage: post.featuredImage?.filePath || null
      })),
      pagination: {
        page: parseInt(page),
        limit: take,
        total,
        totalPages
      }
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.status(500).json({ error: 'Failed to fetch blog posts' });
  }
});

// GET /api/blog/:slug - Get single blog post
router.get('/blog/:slug', async (req, res) => {
  try {
    const { slug } = req.params;

    const post = await prisma.blog.findUnique({
      where: { slug },
      include: {
        author: {
          select: { name: true }
        },
        featuredImage: true
      }
    });

    if (!post || !post.published) {
      return res.status(404).json({ error: 'Blog post not found' });
    }

    res.json({
      ...post,
      author: post.author.name,
      featuredImage: post.featuredImage?.filePath || null
    });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).json({ error: 'Failed to fetch blog post' });
  }
});

// GET /api/testimonials - Get testimonials
router.get('/testimonials', async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const testimonials = await prisma.testimonial.findMany({
      where: { published: true },
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' },
      include: {
        image: true
      }
    });

    res.json(testimonials.map(testimonial => ({
      ...testimonial,
      image: testimonial.image?.filePath || null
    })));
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// GET /api/pages/:slug - Get page content
router.get('/pages/:slug', async (req, res) => {
  try {
    const { slug } = req.params;

    const page = await prisma.page.findUnique({
      where: { slug }
    });

    if (!page) {
      return res.status(404).json({ error: 'Page not found' });
    }

    res.json(page);
  } catch (error) {
    console.error('Error fetching page:', error);
    res.status(500).json({ error: 'Failed to fetch page' });
  }
});

// POST /api/leads - Submit lead form
router.post('/leads', async (req, res) => {
  try {
    const { name, email, phone, message, leadType, carId } = req.body;

    // Basic validation
    if (!name || !email || !leadType) {
      return res.status(400).json({ error: 'Name, email, and lead type are required' });
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        message,
        leadType,
        carId: carId ? parseInt(carId) : null
      }
    });

    // TODO: Send email notification to admin
    // TODO: Send confirmation email to customer

    res.status(201).json({ 
      message: 'Thank you for your inquiry. We will contact you soon!',
      leadId: lead.id
    });
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
});

// GET /api/settings/:key - Get specific setting
router.get('/settings/:key', async (req, res) => {
  try {
    const { key } = req.params;

    const setting = await prisma.setting.findUnique({
      where: { key }
    });

    if (!setting) {
      return res.status(404).json({ error: 'Setting not found' });
    }

    res.json({ key: setting.key, value: setting.value });
  } catch (error) {
    console.error('Error fetching setting:', error);
    res.status(500).json({ error: 'Failed to fetch setting' });
  }
});

// GET /api/settings - Get public settings
router.get('/settings', async (req, res) => {
  try {
    const publicSettings = await prisma.setting.findMany({
      where: {
        key: {
          in: [
            'site_name',
            'site_description',
            'contact_phone',
            'contact_email',
            'contact_address',
            'business_hours',
            'social_facebook',
            'social_twitter',
            'social_instagram'
          ]
        }
      }
    });

    const settings = {};
    publicSettings.forEach(setting => {
      settings[setting.key] = setting.value;
    });

    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

module.exports = router;
