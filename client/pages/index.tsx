import { useEffect, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  color: string;
  status: string;
  images?: string[];
}

interface HomePageData {
  featuredCars: Car[];
  testimonials: Array<{
    id: number;
    name: string;
    content: string;
    rating: number;
  }>;
}

export default function Home() {
  const [data, setData] = useState<HomePageData>({ featuredCars: [], testimonials: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch home page data
    const fetchData = async () => {
      try {
        // This will be replaced with actual API calls
        const mockData: HomePageData = {
          featuredCars: [
            {
              id: 1,
              make: 'Toyota',
              model: 'Camry',
              year: 2023,
              price: 28500,
              mileage: 15000,
              color: 'Silver',
              status: 'available',
              images: ['/images/placeholder-car.jpg']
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
              images: ['/images/placeholder-car.jpg']
            }
          ],
          testimonials: [
            {
              id: 1,
              name: 'John Smith',
              content: 'Excellent service and great car selection!',
              rating: 5
            },
            {
              id: 2,
              name: 'Sarah Johnson',
              content: 'Found my dream car at an amazing price.',
              rating: 5
            }
          ]
        };
        setData(mockData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Car Dealership - Find Your Perfect Car</title>
        <meta name="description" content="Browse our extensive inventory of quality used cars. Find your perfect vehicle today!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="text-2xl font-bold text-primary-600">
                  AutoDeal
                </Link>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/inventory" className="text-secondary-700 hover:text-primary-600">
                  Inventory
                </Link>
                <Link href="/sell-your-car" className="text-secondary-700 hover:text-primary-600">
                  Sell Your Car
                </Link>
                <Link href="/financing" className="text-secondary-700 hover:text-primary-600">
                  Financing
                </Link>
                <Link href="/about" className="text-secondary-700 hover:text-primary-600">
                  About
                </Link>
                <Link href="/contact" className="text-secondary-700 hover:text-primary-600">
                  Contact
                </Link>
                <Link href="/blog" className="text-secondary-700 hover:text-primary-600">
                  Blog
                </Link>
              </div>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Find Your Perfect Car
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-primary-100">
                Browse our extensive inventory of quality vehicles
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/inventory" className="btn-primary bg-white text-primary-600 hover:bg-primary-50">
                  Browse Inventory
                </Link>
                <Link href="/sell-your-car" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
                  Sell Your Car
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Search */}
        <section className="py-16 bg-secondary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-center mb-8">Quick Search</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select className="input-field">
                  <option>Make</option>
                  <option>Toyota</option>
                  <option>Honda</option>
                  <option>Ford</option>
                </select>
                <select className="input-field">
                  <option>Model</option>
                  <option>Camry</option>
                  <option>Accord</option>
                  <option>F-150</option>
                </select>
                <select className="input-field">
                  <option>Year</option>
                  <option>2023</option>
                  <option>2022</option>
                  <option>2021</option>
                </select>
                <button className="btn-primary">
                  Search Cars
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Cars */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Featured Cars</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.featuredCars.map((car) => (
                <div key={car.id} className="card overflow-hidden">
                  <div className="h-48 bg-secondary-200 relative">
                    {/* Placeholder for car image */}
                    <div className="absolute inset-0 flex items-center justify-center text-secondary-500">
                      Car Image
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">
                      {car.year} {car.make} {car.model}
                    </h3>
                    <p className="text-secondary-600 mb-4">
                      {car.mileage.toLocaleString()} miles • {car.color}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-primary-600">
                        ${car.price.toLocaleString()}
                      </span>
                      <Link href={`/inventory/${car.id}`} className="btn-primary">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-secondary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.testimonials.map((testimonial) => (
                <div key={testimonial.id} className="card p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-secondary-700 mb-4">{testimonial.content}</p>
                  <p className="font-semibold text-secondary-900">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-secondary-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">AutoDeal</h3>
                <p className="text-secondary-300">
                  Your trusted partner for finding the perfect car.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-secondary-300">
                  <li><Link href="/inventory">Inventory</Link></li>
                  <li><Link href="/financing">Financing</Link></li>
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/contact">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-secondary-300">
                  <li><Link href="/sell-your-car">Sell Your Car</Link></li>
                  <li><Link href="/financing">Car Financing</Link></li>
                  <li><Link href="/testimonials">Testimonials</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <div className="text-secondary-300 space-y-2">
                  <p>123 Auto Street</p>
                  <p>Car City, ST 12345</p>
                  <p>(555) 123-4567</p>
                  <p>info@autodeal.com</p>
                </div>
              </div>
            </div>
            <div className="border-t border-secondary-700 mt-8 pt-8 text-center text-secondary-400">
              <p>&copy; 2025 AutoDeal. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
