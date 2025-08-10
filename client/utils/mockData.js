// Mock data for demo deployment
export const mockCars = [
  {
    id: 1,
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    price: 28500,
    mileage: 15000,
    color: 'Silver',
    status: 'available',
    vin: 'JT2BF22K0X0000001',
    fuelType: 'GASOLINE',
    transmission: 'Automatic',
    bodyStyle: 'Sedan',
    drivetrain: 'FWD',
    description: 'Low mileage Toyota Camry in excellent condition. Recently serviced and comes with a clean CarFax report.',
    features: ['ABS', 'Air Conditioning', 'Bluetooth', 'Backup Camera', 'Cruise Control'],
    images: ['/images/demo-car-1.jpg'],
    videos: []
  },
  {
    id: 2,
    make: 'Honda',
    model: 'Accord',
    year: 2022,
    price: 26800,
    mileage: 22000,
    color: 'Blue',
    status: 'available',
    vin: 'JT2BF22K0X0000002',
    fuelType: 'GASOLINE',
    transmission: 'Automatic',
    bodyStyle: 'Sedan',
    drivetrain: 'FWD',
    description: 'Reliable Honda Accord with great fuel economy. Perfect for daily commuting.',
    features: ['ABS', 'Air Conditioning', 'GPS Navigation', 'Heated Seats', 'Power Windows'],
    images: ['/images/demo-car-2.jpg'],
    videos: []
  },
  {
    id: 3,
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    price: 42000,
    mileage: 8000,
    color: 'White',
    status: 'available',
    vin: 'JT2BF22K0X0000003',
    fuelType: 'ELECTRIC',
    transmission: 'Automatic',
    bodyStyle: 'Sedan',
    drivetrain: 'RWD',
    description: 'Nearly new Tesla Model 3 with Autopilot. Outstanding electric vehicle with minimal wear.',
    features: ['Autopilot', 'Supercharging', 'Premium Audio', 'Glass Roof', 'Mobile Connector'],
    images: ['/images/demo-car-3.jpg'],
    videos: []
  },
  {
    id: 4,
    make: 'Ford',
    model: 'F-150',
    year: 2023,
    price: 35000,
    mileage: 12000,
    color: 'Black',
    status: 'available',
    vin: 'JT2BF22K0X0000004',
    fuelType: 'GASOLINE',
    transmission: 'Automatic',
    bodyStyle: 'Truck',
    drivetrain: 'AWD',
    description: 'Powerful F-150 truck perfect for work and recreation. Excellent towing capacity.',
    features: ['4WD', 'Towing Package', 'Bed Liner', 'Running Boards', 'Fog Lights'],
    images: ['/images/demo-car-4.jpg'],
    videos: []
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: 'John Smith',
    content: 'Excellent service and great car selection! Found exactly what I was looking for at a fair price. The team was professional and helpful throughout the entire process.',
    rating: 5,
    image: '/images/testimonial-1.jpg'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    content: 'The team at AutoDeal made buying my first car stress-free. They explained everything clearly and helped me find the perfect vehicle within my budget.',
    rating: 5,
    image: '/images/testimonial-2.jpg'
  },
  {
    id: 3,
    name: 'Mike Davis',
    content: 'Professional staff and quality vehicles. Will definitely be back for my next car purchase. The financing options were very competitive.',
    rating: 4,
    image: '/images/testimonial-3.jpg'
  },
  {
    id: 4,
    name: 'Lisa Chen',
    content: 'Great experience from start to finish. The car was exactly as described and the paperwork process was quick and easy.',
    rating: 5,
    image: '/images/testimonial-4.jpg'
  }
];

export const mockBlogPosts = [
  {
    id: 1,
    title: '5 Tips for Buying Your First Used Car',
    slug: '5-tips-buying-first-used-car',
    excerpt: 'Buying your first used car can be overwhelming. Here are our top 5 tips to help you make the right choice.',
    content: `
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
    featuredImage: '/images/blog-1.jpg',
    author: 'AutoDeal Team',
    createdAt: '2025-01-15T10:00:00Z',
    published: true
  },
  {
    id: 2,
    title: 'Electric vs Gasoline: Which is Right for You?',
    slug: 'electric-vs-gasoline-which-is-right',
    excerpt: 'Considering an electric vehicle? Learn about the pros and cons of electric vs gasoline cars.',
    content: `
      <h1>Electric vs Gasoline: Which is Right for You?</h1>
      <p>The automotive landscape is rapidly changing with the rise of electric vehicles. Here's what you need to know:</p>
      <h2>Electric Vehicles</h2>
      <h3>Pros:</h3>
      <ul>
        <li>Lower operating costs</li>
        <li>Environmental benefits</li>
        <li>Instant torque and quiet operation</li>
        <li>Minimal maintenance required</li>
      </ul>
      <h3>Cons:</h3>
      <ul>
        <li>Higher upfront cost</li>
        <li>Limited charging infrastructure</li>
        <li>Range anxiety for long trips</li>
      </ul>
      <h2>Gasoline Vehicles</h2>
      <h3>Pros:</h3>
      <ul>
        <li>Lower purchase price</li>
        <li>Extensive refueling network</li>
        <li>Quick refueling</li>
        <li>Longer range</li>
      </ul>
      <p>The choice depends on your driving habits, budget, and environmental priorities.</p>
    `,
    featuredImage: '/images/blog-2.jpg',
    author: 'AutoDeal Team',
    createdAt: '2025-01-10T14:30:00Z',
    published: true
  }
];

export const mockSettings = {
  site_name: 'AutoDeal',
  site_description: 'Your trusted partner for finding the perfect car',
  contact_phone: '(555) 123-4567',
  contact_email: 'info@autodeal.com',
  contact_address: '123 Auto Street, Car City, ST 12345',
  business_hours: 'Mon-Fri: 9AM-7PM, Sat: 9AM-5PM, Sun: Closed'
};
