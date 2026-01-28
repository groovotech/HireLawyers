import React from 'react';
import { Search } from 'lucide-react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LawyerCard } from '../components/lawyers/LawyerCard';
import { lawyers } from '../data/mockData';
export function ClientDashboard() {
  const recommendedLawyers = lawyers.slice(0, 2);
  return (
    <DashboardLayout role="client">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-500">Manage your cases and find legal help</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Cases */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                Active Cases
              </h3>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <p className="text-gray-600 mb-4">
                You don't have any active cases yet.
              </p>
              <Button>Find a Lawyer</Button>
            </div>
          </Card>

          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Recommended for You
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendedLawyers.map((lawyer) =>
              <LawyerCard key={lawyer.id} lawyer={lawyer} />
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <Card>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Recent Searches
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center text-sm text-gray-600 hover:text-blue-600 cursor-pointer">
                <Search className="h-4 w-4 mr-2" />
                Corporate Law in New York
              </li>
              <li className="flex items-center text-sm text-gray-600 hover:text-blue-600 cursor-pointer">
                <Search className="h-4 w-4 mr-2" />
                Immigration Lawyer
              </li>
            </ul>
          </Card>

          <Card className="bg-blue-900 text-white">
            <h3 className="text-lg font-bold mb-2">Need help?</h3>
            <p className="text-blue-100 text-sm mb-4">
              Our support team is available 24/7 to assist you with any
              questions.
            </p>
            <Button variant="secondary" fullWidth size="sm">
              Contact Support
            </Button>
          </Card>
        </div>
      </div>
    </DashboardLayout>);

}