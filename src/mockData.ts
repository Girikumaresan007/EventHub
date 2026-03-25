import { Event, Booking, ContactRequest } from './types';

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Summer Music Festival',
    description: 'Experience the best live music under the stars with top artists from around the world.',
    location: 'Chennai',
    date: '2026-04-10',
    time: '6:00 PM',
    price: 500,
    organizer: 'ABC Events',
    capacity: 200,
    availableSeats: 150,
    category: 'Music',
    imageUrl: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=1000',
    status: 'ACTIVE'
  },
  {
    id: '2',
    title: 'Tech Innovators Summit',
    description: 'Join industry leaders for a day of networking and groundbreaking technology showcases.',
    location: 'Bangalore',
    date: '2026-05-15',
    time: '9:00 AM',
    price: 1500,
    organizer: 'TechX Global',
    capacity: 500,
    availableSeats: 0,
    category: 'Tech',
    imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1000',
    status: 'SOLD_OUT'
  },
  {
    id: '3',
    title: 'Championship Football Final',
    description: 'The ultimate showdown between the season\'s top two teams. Don\'t miss the action!',
    location: 'Mumbai',
    date: '2026-06-20',
    time: '7:30 PM',
    price: 800,
    organizer: 'Sports Pro',
    capacity: 1000,
    availableSeats: 450,
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1000',
    status: 'ACTIVE'
  },
  {
    id: '4',
    title: 'Startup Pitch Night',
    description: 'Watch the next generation of entrepreneurs pitch their ideas to a panel of expert investors.',
    location: 'Hyderabad',
    date: '2026-07-05',
    time: '5:00 PM',
    price: 200,
    organizer: 'Venture Hub',
    capacity: 100,
    availableSeats: 25,
    category: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1000',
    status: 'ACTIVE'
  },
  {
    id: '5',
    title: 'Modern Art Exhibition',
    description: 'A curated collection of contemporary masterpieces from emerging local artists.',
    location: 'Delhi',
    date: '2026-08-12',
    time: '10:00 AM',
    price: 300,
    organizer: 'Art Collective',
    capacity: 150,
    availableSeats: 120,
    category: 'Art',
    imageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=1000',
    status: 'ACTIVE'
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    eventId: '1',
    eventTitle: 'Summer Music Festival',
    attendeeName: 'John Doe',
    attendeeEmail: 'john@example.com',
    bookingDate: '2026-03-20',
    amount: 525,
    status: 'CONFIRMED'
  },
  {
    id: 'b2',
    eventId: '1',
    eventTitle: 'Summer Music Festival',
    attendeeName: 'Jane Smith',
    attendeeEmail: 'jane@example.com',
    bookingDate: '2026-03-21',
    amount: 525,
    status: 'CONFIRMED'
  },
  {
    id: 'b3',
    eventId: '3',
    eventTitle: 'Championship Football Final',
    attendeeName: 'Michael Brown',
    attendeeEmail: 'michael@example.com',
    bookingDate: '2026-03-22',
    amount: 825,
    status: 'CONFIRMED'
  },
  {
    id: 'b4',
    eventId: '4',
    eventTitle: 'Startup Pitch Night',
    attendeeName: 'Sarah Wilson',
    attendeeEmail: 'sarah@example.com',
    bookingDate: '2026-03-23',
    amount: 225,
    status: 'CONFIRMED'
  },
  {
    id: 'b5',
    eventId: '5',
    eventTitle: 'Modern Art Exhibition',
    attendeeName: 'David Lee',
    attendeeEmail: 'david@example.com',
    bookingDate: '2026-03-24',
    amount: 325,
    status: 'CONFIRMED'
  }
];

export const MOCK_CONTACT_REQUESTS: ContactRequest[] = [
  {
    id: 'c1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    eventName: 'Corporate Gala',
    description: 'I would like to book the entire venue for a corporate event in September.',
    date: '2026-03-24',
    status: 'PENDING'
  },
  {
    id: 'c2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    description: 'Is there a discount for group bookings of more than 20 people?',
    date: '2026-03-23',
    status: 'RESOLVED'
  }
];
