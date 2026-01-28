import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center">
              <Scale className="h-8 w-8 text-blue-400" />
              <span className="ml-2 text-xl font-bold text-white">
                LexConnect
              </span>
            </Link>
            <p className="mt-4 text-gray-400 text-sm">
              Connecting clients with trusted legal professionals. Secure,
              verified, and accessible legal services for everyone.
            </p>
            <div className="mt-6 flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link
                  to="/lawyers"
                  className="text-base text-gray-400 hover:text-white">

                  Find a Lawyer
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  How it Works
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Trust & Safety
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">
              For Lawyers
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Join as a Lawyer
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Success Stories
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Resources
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Community
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">
              Legal
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-base text-gray-400 hover:text-white">

                  Disclaimers
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8">
          <p className="text-base text-gray-400 text-center">
            &copy; {new Date().getFullYear()} LexConnect. All rights reserved.
            Not a law firm and does not provide legal advice.
          </p>
        </div>
      </div>
    </footer>);

}