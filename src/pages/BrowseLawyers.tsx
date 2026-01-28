import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { LawyerCard } from '../components/lawyers/LawyerCard';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { lawyers, categories } from '../data/mockData';
export function BrowseLawyers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const filteredLawyers = lawyers.filter((lawyer) => {
    const matchesSearch =
    lawyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lawyer.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ?
    lawyer.specialty === selectedCategory :
    true;
    return matchesSearch && matchesCategory;
  });
  const categoryOptions = [
  {
    value: '',
    label: 'All Categories'
  },
  ...categories.map((c) => ({
    value: c.name,
    label: c.name
  }))];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Find a Lawyer</h1>
            <p className="mt-1 text-gray-500">
              Browse top-rated legal professionals for your needs
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <Input
                placeholder="Search by name or keyword..."
                icon={<Search className="h-5 w-5 text-gray-400" />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />

            </div>
            <div>
              <Select
                options={categoryOptions}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)} />

            </div>
            <div>
              <Button
                variant="outline"
                fullWidth
                icon={<Filter className="h-4 w-4" />}>

                More Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLawyers.map((lawyer) =>
          <LawyerCard key={lawyer.id} lawyer={lawyer} />
          )}
        </div>

        {filteredLawyers.length === 0 &&
        <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900">
              No lawyers found
            </h3>
            <p className="mt-2 text-gray-500">
              Try adjusting your search or filters.
            </p>
          </div>
        }
      </main>

      <Footer />
    </div>);

}