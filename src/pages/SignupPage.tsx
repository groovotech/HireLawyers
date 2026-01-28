import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Scale, Briefcase, User } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
export function SignupPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialRole = searchParams.get('role') === 'lawyer' ? 'lawyer' : null;
  const [role, setRole] = useState<'lawyer' | 'client' | null>(initialRole);
  const [isLoading, setIsLoading] = useState(false);
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      if (role === 'lawyer') {
        navigate('/dashboard/lawyer');
      } else {
        navigate('/dashboard/client');
      }
    }, 1500);
  };
  if (!role) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <Link to="/" className="inline-flex items-center mb-6">
            <Scale className="h-12 w-12 text-blue-900" />
          </Link>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8">
            Join LexConnect
          </h2>
          <p className="text-gray-600 mb-8">
            Select your account type to get started
          </p>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              hover
              className="cursor-pointer border-2 hover:border-blue-500 transition-all"
              onClick={() => setRole('client')}>

              <div className="flex flex-col items-center text-center p-6">
                <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-900">
                  <User className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  I need legal help
                </h3>
                <p className="text-gray-500">
                  Find and hire top lawyers for your personal or business needs.
                </p>
                <Button variant="outline" className="mt-6 w-full">
                  Join as Client
                </Button>
              </div>
            </Card>

            <Card
              hover
              className="cursor-pointer border-2 hover:border-blue-500 transition-all"
              onClick={() => setRole('lawyer')}>

              <div className="flex flex-col items-center text-center p-6">
                <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 text-emerald-800">
                  <Briefcase className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  I am a lawyer
                </h3>
                <p className="text-gray-500">
                  Grow your practice, manage cases, and connect with new
                  clients.
                </p>
                <Button variant="outline" className="mt-6 w-full">
                  Join as Lawyer
                </Button>
              </div>
            </Card>
          </div>
          <div className="text-center mt-8">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-medium text-blue-600 hover:text-blue-500">

                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>);

  }
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Link to="/" className="flex items-center">
            <Scale className="h-12 w-12 text-blue-900" />
          </Link>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Create your {role === 'lawyer' ? 'Lawyer' : 'Client'} account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          <button
            onClick={() => setRole(null)}
            className="font-medium text-blue-600 hover:text-blue-500">

            Change account type
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSignup}>
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" required />
              <Input label="Last Name" required />
            </div>

            <Input
              label="Email address"
              type="email"
              autoComplete="email"
              required />


            <Input label="Password" type="password" required />

            {role === 'lawyer' &&
            <>
                <Input
                label="Bar Association Number"
                required
                placeholder="e.g. 12345678" />

                <Input
                label="Primary Practice Area"
                required
                placeholder="e.g. Corporate Law" />

              </>
            }

            <div>
              <Button type="submit" fullWidth isLoading={isLoading}>
                Create Account
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>);

}