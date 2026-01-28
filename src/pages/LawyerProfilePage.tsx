import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Globe, Award, CheckCircle, MessageSquare } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Rating } from '../components/ui/Rating';
import { Card } from '../components/ui/Card';
import { ServiceCard } from '../components/lawyers/ServiceCard';
import { ReviewCard } from '../components/lawyers/ReviewCard';
import { Modal } from '../components/ui/Modal';
import { lawyers } from '../data/mockData';
export function LawyerProfilePage() {
  const { id } = useParams();
  const lawyer = lawyers.find((l) => l.id === id) || lawyers[0];
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  if (!lawyer) return <div>Lawyer not found</div>;
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Profile Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header Card */}
            <Card className="relative overflow-visible">
              <div className="flex flex-col sm:flex-row items-start">
                <Avatar
                  src={lawyer.avatar}
                  alt={lawyer.name}
                  size="xl"
                  className="border-4 border-white shadow-sm" />

                <div className="mt-4 sm:mt-0 sm:ml-6 flex-grow">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center">
                        <h1 className="text-2xl font-bold text-gray-900">
                          {lawyer.name}
                        </h1>
                        {lawyer.verified &&
                        <CheckCircle className="ml-2 h-5 w-5 text-blue-500" />
                        }
                      </div>
                      <p className="text-lg text-gray-600">
                        {lawyer.specialty}
                      </p>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-2xl font-bold text-gray-900">
                        ${lawyer.hourlyRate}
                      </p>
                      <p className="text-sm text-gray-500">/hour</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {lawyer.location}
                    </div>
                    <div className="flex items-center">
                      <Rating
                        rating={lawyer.rating}
                        count={lawyer.reviewCount}
                        size="sm" />

                    </div>
                    <div className="flex items-center">
                      <Globe className="h-4 w-4 mr-1" />
                      {lawyer.languages.join(', ')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  About
                </h3>
                <p className="text-gray-600 leading-relaxed">{lawyer.bio}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {lawyer.education.map((edu, idx) =>
                <Badge key={idx} variant="gray">
                    {edu}
                  </Badge>
                )}
                <Badge variant="secondary">
                  {lawyer.yearsExperience} Years Experience
                </Badge>
              </div>
            </Card>

            {/* Services Section */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Services Offered
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lawyer.services.map((service) =>
                <ServiceCard
                  key={service.id}
                  service={service}
                  onSelect={() => setIsContactModalOpen(true)} />

                )}
              </div>
            </div>

            {/* Reviews Section */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Client Reviews
              </h2>
              <div className="space-y-4">
                {lawyer.reviews.map((review) =>
                <ReviewCard key={review.id} review={review} />
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Card>
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Interested in working with {lawyer.name.split(' ')[0]}?
                </h3>
                <Button
                  fullWidth
                  size="lg"
                  onClick={() => setIsContactModalOpen(true)}>

                  Contact Lawyer
                </Button>
                <Button variant="outline" fullWidth className="mt-3">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
                <p className="mt-4 text-xs text-center text-gray-500">
                  Secure payment • 100% Satisfaction Guarantee
                </p>
              </Card>

              <Card>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                  Credentials
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Award className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600">
                      Verified Bar Association Member
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600">
                      Background Check Cleared
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Award className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600">
                      Top Rated in {lawyer.specialty}
                    </span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <Modal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        title={`Contact ${lawyer.name}`}>

        <div className="space-y-4">
          <p className="text-gray-600">
            Send a message to describe your case. {lawyer.name.split(' ')[0]}{' '}
            typically responds within 24 hours.
          </p>
          <textarea
            className="w-full h-32 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="Describe your legal issue...">
          </textarea>
          <div className="flex justify-end space-x-3">
            <Button
              variant="ghost"
              onClick={() => setIsContactModalOpen(false)}>

              Cancel
            </Button>
            <Button onClick={() => setIsContactModalOpen(false)}>
              Send Message
            </Button>
          </div>
        </div>
      </Modal>
    </div>);

}