import React from 'react';
import { Briefcase, DollarSign, Star, Eye, Plus } from 'lucide-react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { StatCard } from '../components/dashboard/StatCard';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
export function LawyerDashboard() {
  return (
    <DashboardLayout role="lawyer">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Welcome back, Sarah</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create New Service
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Active Cases"
          value="12"
          icon={<Briefcase className="h-6 w-6 text-blue-600" />}
          trend={{
            value: 8,
            label: 'vs last month',
            positive: true
          }} />

        <StatCard
          title="Total Earnings"
          value="$14,500"
          icon={<DollarSign className="h-6 w-6 text-green-600" />}
          trend={{
            value: 12,
            label: 'vs last month',
            positive: true
          }} />

        <StatCard
          title="Rating"
          value="4.9"
          icon={<Star className="h-6 w-6 text-amber-500" />} />

        <StatCard
          title="Profile Views"
          value="1,234"
          icon={<Eye className="h-6 w-6 text-indigo-600" />}
          trend={{
            value: 5,
            label: 'vs last month',
            positive: true
          }} />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) =>
              <div
                key={item}
                className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">

                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">
                      New case inquiry from Michael Chen
                    </p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    View
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Profile Completion */}
        <div>
          <Card>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Profile Strength
            </h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                    Strong
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-blue-600">
                    85%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                <div
                  style={{
                    width: '85%'
                  }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500">
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Complete your profile to appear higher in search results.
            </p>
            <Button variant="outline" fullWidth size="sm">
              Edit Profile
            </Button>
          </Card>
        </div>
      </div>
    </DashboardLayout>);

}