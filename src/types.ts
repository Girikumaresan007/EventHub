export type Role = 'ADMIN' | 'USER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  time: string;
  price: number;
  organizer: string;
  capacity: number;
  availableSeats: number;
  category: 'Music' | 'Tech' | 'Sports' | 'Business' | 'Art';
  imageUrl: string;
  status: 'ACTIVE' | 'SOLD_OUT' | 'CANCELLED';
}

export interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  bookingDate: string;
  amount: number;
  status: 'CONFIRMED' | 'CANCELLED';
}

export interface ContactRequest {
  id: string;
  name: string;
  email: string;
  eventName?: string;
  description: string;
  date: string;
  status: 'PENDING' | 'RESOLVED';
}
