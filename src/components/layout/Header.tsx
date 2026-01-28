import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, Menu, X, User, Bell, MessageSquare } from 'lucide-react';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  // Mock authentication state - in a real app this would come from context
  const isLawyer = location.pathname.includes('/dashboard/lawyer');
  const isClient = location.pathname.includes('/dashboard/client');
  const isLoggedIn = isLawyer || isClient;
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <Scale className="h-8 w-8 text-blue-900" />
              <span className="ml-2 text-xl font-bold text-gray-900">
                LexConnect
              </span>
            </Link>
            <nav className="hidden md:ml-8 md:flex md:space-x-8 items-center">
              <Link
                to="/lawyers"
                className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">

                Find a Lawyer
              </Link>
              <Link
                to="#"
                className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">

                How it Works
              </Link>
              <Link
                to="#"
                className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">

                Resources
              </Link>
            </nav>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ?
            <>
                <button className="text-gray-400 hover:text-gray-500 p-1">
                  <MessageSquare className="h-6 w-6" />
                </button>
                <button className="text-gray-400 hover:text-gray-500 p-1">
                  <Bell className="h-6 w-6" />
                </button>
                <div className="ml-3 relative flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">
                    {isLawyer ? 'Sarah Jenkins' : 'Michael Chen'}
                  </span>
                  <Avatar
                  alt="User"
                  src={
                  isLawyer ?
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' :
                  undefined
                  }
                  size="sm" />

                </div>
              </> :

            <>
                <Link
                to="/login"
                className="text-gray-500 hover:text-gray-900 text-sm font-medium">

                  Log in
                </Link>
                <Link to="/signup">
                  <Button variant="primary" size="sm">
                    Sign up
                  </Button>
                </Link>
                <Link to="/signup?role=lawyer">
                  <Button variant="outline" size="sm">
                    Join as Lawyer
                  </Button>
                </Link>
              </>
            }
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">

              <span className="sr-only">Open main menu</span>
              {isMenuOpen ?
              <X className="block h-6 w-6" aria-hidden="true" /> :

              <Menu className="block h-6 w-6" aria-hidden="true" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen &&
      <div className="md:hidden bg-white border-t border-gray-200">
          <div className="pt-2 pb-3 space-y-1">
            <Link
            to="/lawyers"
            className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700">

              Find a Lawyer
            </Link>
            <Link
            to="#"
            className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700">

              How it Works
            </Link>
            <Link
            to="#"
            className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700">

              Resources
            </Link>
          </div>
          <div className="pt-4 pb-4 border-t border-gray-200">
            {isLoggedIn ?
          <div className="flex items-center px-4">
                <div className="flex-shrink-0">
                  <Avatar
                alt="User"
                src={
                isLawyer ?
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' :
                undefined
                } />

                </div>
                <div className="ml-3">
                  <div className="text-base font-medium text-gray-800">
                    {isLawyer ? 'Sarah Jenkins' : 'Michael Chen'}
                  </div>
                  <div className="text-sm font-medium text-gray-500">
                    {isLawyer ? 'sarah@example.com' : 'michael@example.com'}
                  </div>
                </div>
              </div> :

          <div className="px-4 space-y-3">
                <Link
              to="/login"
              className="block text-base font-medium text-gray-500 hover:text-gray-900">

                  Log in
                </Link>
                <Link to="/signup" className="block w-full">
                  <Button fullWidth>Sign up</Button>
                </Link>
              </div>
          }
          </div>
        </div>
      }
    </header>);

}