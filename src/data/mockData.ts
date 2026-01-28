import { Lawyer, Category } from '../types';

export const categories: Category[] = [
{
  id: '1',
  name: 'Civil Law',
  icon: 'Scale',
  description: 'Disputes between individuals or organizations'
},
{
  id: '2',
  name: 'Criminal Law',
  icon: 'Gavel',
  description: 'Defense against criminal charges'
},
{
  id: '3',
  name: 'Corporate Law',
  icon: 'Building2',
  description: 'Business formation, contracts, and compliance'
},
{
  id: '4',
  name: 'Family Law',
  icon: 'Users',
  description: 'Divorce, custody, and adoption matters'
},
{
  id: '5',
  name: 'Immigration',
  icon: 'Globe',
  description: 'Visas, citizenship, and residency'
},
{
  id: '6',
  name: 'Real Estate',
  icon: 'Home',
  description: 'Property transactions and disputes'
},
{
  id: '7',
  name: 'Intellectual Property',
  icon: 'Lightbulb',
  description: 'Patents, trademarks, and copyrights'
},
{
  id: '8',
  name: 'Tax Law',
  icon: 'FileText',
  description: 'Tax planning and IRS disputes'
}];


export const lawyers: Lawyer[] = [
{
  id: '1',
  name: 'Sarah Jenkins',
  avatar:
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
  specialty: 'Corporate Law',
  bio: 'Specializing in startup formation and venture capital financing with over 10 years of experience helping businesses grow.',
  location: 'New York, NY',
  yearsExperience: 12,
  rating: 4.9,
  reviewCount: 124,
  hourlyRate: 350,
  verified: true,
  languages: ['English', 'Spanish'],
  education: ['Harvard Law School', 'Yale University'],
  services: [
  {
    id: 's1',
    title: 'Startup Incorporation Package',
    description:
    'Complete Delaware C-Corp formation including bylaws and initial board resolutions.',
    price: 1500,
    deliveryTime: '5 days'
  },
  {
    id: 's2',
    title: 'Contract Review',
    description:
    'Detailed review of one commercial contract up to 20 pages.',
    price: 450,
    deliveryTime: '2 days'
  },
  {
    id: 's3',
    title: 'Terms of Service & Privacy Policy',
    description: 'Custom drafted policies for your website or app.',
    price: 800,
    deliveryTime: '4 days'
  }],

  reviews: [
  {
    id: 'r1',
    authorName: 'Michael Chen',
    rating: 5,
    comment:
    'Sarah was incredibly helpful with our Series A funding documents. Highly recommended!',
    date: '2023-10-15'
  },
  {
    id: 'r2',
    authorName: 'Jessica Day',
    rating: 5,
    comment:
    'Fast, professional, and very knowledgeable about tech startups.',
    date: '2023-09-22'
  }]

},
{
  id: '2',
  name: 'David Rodriguez',
  avatar:
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
  specialty: 'Criminal Defense',
  bio: 'Former prosecutor turned defense attorney. I fight aggressively for my clients rights in both state and federal courts.',
  location: 'Chicago, IL',
  yearsExperience: 15,
  rating: 4.8,
  reviewCount: 89,
  hourlyRate: 400,
  verified: true,
  languages: ['English', 'Spanish'],
  education: ['University of Chicago Law School'],
  services: [
  {
    id: 's4',
    title: 'Initial Case Consultation',
    description:
    'One hour review of your case details and strategy planning.',
    price: 300,
    deliveryTime: '1 day'
  },
  {
    id: 's5',
    title: 'DUI Defense Representation',
    description: 'Full representation for first-time DUI offenses.',
    price: 2500,
    deliveryTime: 'Ongoing'
  }],

  reviews: [
  {
    id: 'r3',
    authorName: 'Robert Smith',
    rating: 5,
    comment:
    'David saved my career. I cannot thank him enough for his dedication.',
    date: '2023-11-05'
  }]

},
{
  id: '3',
  name: 'Emily Chen',
  avatar:
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
  specialty: 'Immigration',
  bio: 'Dedicated to helping families stay together and businesses hire global talent. Compassionate and effective legal representation.',
  location: 'San Francisco, CA',
  yearsExperience: 8,
  rating: 5.0,
  reviewCount: 56,
  hourlyRate: 275,
  verified: true,
  languages: ['English', 'Mandarin'],
  education: ['Stanford Law School'],
  services: [
  {
    id: 's6',
    title: 'Green Card Application',
    description:
    'Full assistance with family-based permanent residence application.',
    price: 2000,
    deliveryTime: '2 weeks'
  },
  {
    id: 's7',
    title: 'H-1B Visa Petition',
    description:
    'Preparation and filing of employment-based visa petition.',
    price: 3000,
    deliveryTime: '3 weeks'
  }],

  reviews: [
  {
    id: 'r4',
    authorName: 'Li Wei',
    rating: 5,
    comment:
    'Emily made a complex process feel simple. She is very responsive.',
    date: '2023-12-01'
  }]

},
{
  id: '4',
  name: 'James Wilson',
  avatar:
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
  specialty: 'Family Law',
  bio: 'Helping clients navigate difficult family transitions with dignity and strength. Divorce, custody, and mediation services.',
  location: 'Austin, TX',
  yearsExperience: 20,
  rating: 4.7,
  reviewCount: 210,
  hourlyRate: 325,
  verified: true,
  languages: ['English'],
  education: ['University of Texas School of Law'],
  services: [
  {
    id: 's8',
    title: 'Uncontested Divorce',
    description: 'Flat fee service for amicable divorce proceedings.',
    price: 1500,
    deliveryTime: '4 weeks'
  },
  {
    id: 's9',
    title: 'Prenuptial Agreement',
    description: 'Drafting and negotiation of premarital agreements.',
    price: 1200,
    deliveryTime: '1 week'
  }],

  reviews: [
  {
    id: 'r5',
    authorName: 'Amanda K.',
    rating: 4,
    comment: 'Very professional and experienced.',
    date: '2023-08-14'
  }]

},
{
  id: '5',
  name: 'Olivia Thompson',
  avatar:
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
  specialty: 'Intellectual Property',
  bio: 'Protecting your creative assets. Specializing in trademark registration and copyright enforcement for artists and brands.',
  location: 'Los Angeles, CA',
  yearsExperience: 6,
  rating: 4.9,
  reviewCount: 42,
  hourlyRate: 290,
  verified: true,
  languages: ['English', 'French'],
  education: ['UCLA School of Law'],
  services: [
  {
    id: 's10',
    title: 'Trademark Search & Filing',
    description: 'Comprehensive search and application filing with USPTO.',
    price: 850,
    deliveryTime: '1 week'
  }],

  reviews: [
  {
    id: 'r6',
    authorName: 'Brand Co.',
    rating: 5,
    comment:
    'Olivia secured our trademark when others said it was impossible.',
    date: '2023-10-30'
  }]

},
{
  id: '6',
  name: 'Marcus Johnson',
  avatar:
  'https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
  specialty: 'Real Estate',
  bio: 'Commercial and residential real estate attorney. I ensure your property transactions are secure and compliant.',
  location: 'Miami, FL',
  yearsExperience: 14,
  rating: 4.8,
  reviewCount: 115,
  hourlyRate: 375,
  verified: true,
  languages: ['English', 'Spanish', 'Portuguese'],
  education: ['University of Miami School of Law'],
  services: [
  {
    id: 's11',
    title: 'Closing Representation',
    description: 'Legal representation during property closing.',
    price: 1000,
    deliveryTime: '1 day'
  }],

  reviews: [
  {
    id: 'r7',
    authorName: 'Real Estate Pros',
    rating: 5,
    comment: 'Marcus is the best in Miami.',
    date: '2023-11-12'
  }]

}];