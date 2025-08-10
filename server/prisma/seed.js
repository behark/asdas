const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@autodeal.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@autodeal.com',
      passwordHash: adminPassword,
      role: 'ADMIN'
    }
  });

  console.log('👤 Created admin user:', admin.email);

  // Create car features
  const features = [
    'ABS',
    'Air Conditioning',
    'Airbags',
    'Alloy Wheels',
    'Backup Camera',
    'Bluetooth',
    'Cruise Control',
    'GPS Navigation',
    'Heated Seats',
    'Keyless Entry',
    'Leather Seats',
    'Parking Sensors',
    'Power Steering',
    'Power Windows',
    'Sunroof',
    'USB Ports'
  ];

  for (const featureName of features) {
    await prisma.carFeature.upsert({
      where: { name: featureName },
      update: {},
      create: { name: featureName }
    });
  }

  console.log('🔧 Created car features');

  // Create sample cars
  const sampleCars = [
    {
      make: 'Toyota',
      model: 'Camry',
      year: 2023,
      price: 28500,
      mileage: 15000,
      vin: 'JT2BF22K0X0000001',
      fuelType: 'GASOLINE',
      transmission: 'Automatic',
      bodyStyle: 'Sedan',
      drivetrain: 'FWD',
      color: 'Silver',
      description: 'Low mileage Toyota Camry in excellent condition. Recently serviced and comes with a clean CarFax report.'
    },
    {
      make: 'Honda',
      model: 'Accord',
      year: 2022,
      price: 26800,
      mileage: 22000,
      vin: 'JT2BF22K0X0000002',
      fuelType: 'GASOLINE',
      transmission: 'Automatic',
      bodyStyle: 'Sedan',
      drivetrain: 'FWD',
      color: 'Blue',
      description: 'Reliable Honda Accord with great fuel economy. Perfect for daily commuting.'
    },
    {
      make: 'Tesla',
      model: 'Model 3',
      year: 2023,
      price: 42000,
      mileage: 8000,
      vin: 'JT2BF22K0X0000003',
      fuelType: 'ELECTRIC',
      transmission: 'Automatic',
      bodyStyle: 'Sedan',
      drivetrain: 'RWD',
      color: 'White',
      description: 'Nearly new Tesla Model 3 with Autopilot. Outstanding electric vehicle with minimal wear.'
    }
  ];

  for (const carData of sampleCars) {
    const car = await prisma.car.create({
      data: carData
    });

    // Add some features to each car
    const randomFeatures = features.slice(0, 5 + Math.floor(Math.random() * 5));
    for (const featureName of randomFeatures) {
      const feature = await prisma.carFeature.findUnique({
        where: { name: featureName }
      });
      
      if (feature) {
        await prisma.carFeatureMap.create({
          data: {
            carId: car.id,
            featureId: feature.id
          }
        });
      }
    }
  }

  console.log('🚗 Created sample cars');

  // Create sample pages
  const pages = [
    {
      slug: 'home',
      title: 'Home Page',
      contentHtml: '<h1>Welcome to AutoDeal</h1><p>Your trusted partner for finding the perfect car.</p>',
      seoTitle: 'AutoDeal - Find Your Perfect Car',
      seoDescription: 'Browse our extensive inventory of quality used cars. Find your perfect vehicle today!'
    },
    {
      slug: 'about',
      title: 'About Us',
      contentHtml: '<h1>About AutoDeal</h1><p>We have been serving customers for over 20 years with quality vehicles and exceptional service.</p>',
      seoTitle: 'About AutoDeal - Your Trusted Car Dealer',
      seoDescription: 'Learn more about AutoDeal and our commitment to providing quality vehicles and exceptional customer service.'
    },
    {
      slug: 'contact',
      title: 'Contact Us',
      contentHtml: '<h1>Contact AutoDeal</h1><p>Visit our showroom or contact us today to find your perfect car.</p>',
      seoTitle: 'Contact AutoDeal - Get in Touch',
      seoDescription: 'Contact AutoDeal for all your car buying needs. Visit our showroom or call us today.'
    }
  ];

  for (const pageData of pages) {
    await prisma.page.upsert({
      where: { slug: pageData.slug },
      update: pageData,
      create: pageData
    });
  }

  console.log('📄 Created sample pages');

  // Create sample testimonials
  const testimonials = [
    {
      name: 'John Smith',
      content: 'Excellent service and great car selection! Found exactly what I was looking for at a fair price.',
      rating: 5
    },
    {
      name: 'Sarah Johnson',
      content: 'The team at AutoDeal made buying my first car stress-free. Highly recommended!',
      rating: 5
    },
    {
      name: 'Mike Davis',
      content: 'Professional staff and quality vehicles. Will definitely be back for my next car purchase.',
      rating: 4
    }
  ];

  for (const testimonialData of testimonials) {
    await prisma.testimonial.create({
      data: testimonialData
    });
  }

  console.log('⭐ Created sample testimonials');

  // Create sample blog post
  const blogPost = await prisma.blog.create({
    data: {
      title: '5 Tips for Buying Your First Used Car',
      slug: '5-tips-buying-first-used-car',
      contentHtml: `
        <h1>5 Tips for Buying Your First Used Car</h1>
        <p>Buying your first used car can be overwhelming. Here are our top 5 tips to help you make the right choice:</p>
        <ol>
          <li><strong>Set a budget</strong> - Determine how much you can afford including insurance, taxes, and registration.</li>
          <li><strong>Research the car</strong> - Check the car's history, common issues, and market value.</li>
          <li><strong>Inspect thoroughly</strong> - Look for signs of wear, damage, or poor maintenance.</li>
          <li><strong>Take a test drive</strong> - Drive in various conditions to assess the car's performance.</li>
          <li><strong>Get a professional inspection</strong> - Have a qualified mechanic inspect the vehicle.</li>
        </ol>
        <p>Following these tips will help ensure you make a smart purchase decision.</p>
      `,
      published: true,
      authorId: admin.id,
      seoTitle: '5 Essential Tips for Buying Your First Used Car',
      seoDescription: 'Learn the top 5 tips for buying your first used car. Make a smart purchase with our expert advice.'
    }
  });

  console.log('📝 Created sample blog post');

  // Create settings
  const settings = [
    { key: 'site_name', value: 'AutoDeal' },
    { key: 'site_description', value: 'Your trusted partner for finding the perfect car' },
    { key: 'contact_phone', value: '(555) 123-4567' },
    { key: 'contact_email', value: 'info@autodeal.com' },
    { key: 'contact_address', value: '123 Auto Street, Car City, ST 12345' },
    { key: 'business_hours', value: 'Mon-Fri: 9AM-7PM, Sat: 9AM-5PM, Sun: Closed' }
  ];

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting
    });
  }

  console.log('⚙️ Created site settings');

  console.log('✅ Database seed completed successfully!');
  console.log('📧 Admin login: admin@autodeal.com / admin123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
