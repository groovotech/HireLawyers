import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Shield, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { CategoryCard } from '../components/lawyers/CategoryCard';
import { LawyerCard } from '../components/lawyers/LawyerCard';
import { categories, lawyers } from '../data/mockData';
export function LandingPage() {
  const featuredLawyers = lawyers.slice(0, 3);
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative bg-blue-900 overflow-hidden">
          <div className="absolute inset-0">
            <img
              className="w-full h-full object-cover opacity-20"
              src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80"
              alt="Legal background" />

            <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-blue-900/80 mix-blend-multiply" />
          </div>

          <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find Your Legal Expert
            </h1>
            <p className="mt-6 text-xl text-blue-100 max-w-3xl">
              Connect with verified, top-rated lawyers for your personal and
              business needs. Transparent pricing, secure communication, and
              peace of mind.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/lawyers">
                <Button size="lg" className="w-full sm:w-auto">
                  Find a Lawyer
                </Button>
              </Link>
              <Link to="/signup?role=lawyer">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto">

                  Join as a Lawyer
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
          <div className="bg-white rounded-lg shadow-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-3">
                <Input
                  placeholder="What legal help do you need?"
                  icon={<Search className="h-5 w-5 text-gray-400" />}
                  className="h-12" />

              </div>
              <Button size="lg" className="h-12">
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Browse by Practice Area
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Find specialized legal help for your specific situation
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) =>
            <CategoryCard key={category.id} category={category} />
            )}
          </div>
        </div>

        {/* Featured Lawyers */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900">
                  Top Rated Lawyers
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                  Connect with highly reviewed professionals
                </p>
              </div>
              <Link
                to="/lawyers"
                className="hidden sm:flex items-center text-blue-900 font-medium hover:text-blue-700">

                View all lawyers <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredLawyers.map((lawyer) =>
              <LawyerCard key={lawyer.id} lawyer={lawyer} />
              )}
            </div>
            <div className="mt-8 text-center sm:hidden">
              <Link to="/lawyers">
                <Button variant="outline" fullWidth>
                  View all lawyers
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900">
              How LexConnect Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-900 mx-auto mb-6">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                1. Browse Lawyers
              </h3>
              <p className="text-gray-500">
                Search by specialty, location, and price. Read verified reviews
                from real clients.
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-900 mx-auto mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                2. Review Profiles
              </h3>
              <p className="text-gray-500">
                Check credentials, experience, and service packages to find the
                perfect match.
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-900 mx-auto mb-6">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                3. Get Legal Help
              </h3>
              <p className="text-gray-500">
                Hire your lawyer, manage your case, and pay securely through our
                platform.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="bg-blue-900 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-white mb-2">10k+</div>
                <div className="text-blue-200">Verified Lawyers</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">50k+</div>
                <div className="text-blue-200">Cases Solved</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
                <div className="text-blue-200">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-blue-200">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>);

}