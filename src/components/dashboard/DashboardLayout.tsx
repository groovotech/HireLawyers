import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  Briefcase,
  Settings,
  LogOut,
  User } from
'lucide-react';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
interface DashboardLayoutProps {
  children: React.ReactNode;
  role: 'lawyer' | 'client';
}
export function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const location = useLocation();
  const lawyerLinks = [
  {
    name: 'Dashboard',
    href: '/dashboard/lawyer',
    icon: LayoutDashboard
  },
  {
    name: 'My Profile',
    href: '/lawyers/1',
    icon: User
  },
  {
    name: 'Active Cases',
    href: '#',
    icon: Briefcase
  },
  {
    name: 'Messages',
    href: '#',
    icon: MessageSquare
  },
  {
    name: 'Settings',
    href: '#',
    icon: Settings
  }];

  const clientLinks = [
  {
    name: 'Dashboard',
    href: '/dashboard/client',
    icon: LayoutDashboard
  },
  {
    name: 'My Cases',
    href: '#',
    icon: Briefcase
  },
  {
    name: 'Messages',
    href: '#',
    icon: MessageSquare
  },
  {
    name: 'Settings',
    href: '#',
    icon: Settings
  }];

  const links = role === 'lawyer' ? lawyerLinks : clientLinks;
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <nav className="space-y-1">
              {links.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`
                      group flex items-center px-3 py-2 text-sm font-medium rounded-md
                      ${isActive ? 'bg-blue-50 text-blue-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                    `}>

                    <link.icon
                      className={`
                        flex-shrink-0 -ml-1 mr-3 h-6 w-6
                        ${isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'}
                      `} />

                    <span className="truncate">{link.name}</span>
                  </Link>);

              })}
              <button className="w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 mt-8">
                <LogOut className="flex-shrink-0 -ml-1 mr-3 h-6 w-6 text-gray-400 group-hover:text-gray-500" />
                <span className="truncate">Sign out</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <main className="lg:col-span-9">{children}</main>
        </div>
      </div>

      <Footer />
    </div>);

}