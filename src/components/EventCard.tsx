import { MapPin, Calendar, Users, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Event } from '../types';
import { formatCurrency, formatDate } from '../lib/utils';

interface EventCardProps {
  event: Event;
  key?: string | number;
}

export default function EventCard({ event }: EventCardProps) {
  const isSoldOut = event.availableSeats === 0 || event.status === 'SOLD_OUT';

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
            isSoldOut ? 'bg-red-500 text-white' : 'bg-indigo-600 text-white'
          }`}>
            {isSoldOut ? 'Sold Out' : event.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{event.title}</h3>
          <span className="text-lg font-bold text-indigo-600">{formatCurrency(event.price)}</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>

        <div className="space-y-2 mb-6">
          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="h-4 w-4 mr-2 text-indigo-500" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <Calendar className="h-4 w-4 mr-2 text-indigo-500" />
            <span>{formatDate(event.date)} • {event.time}</span>
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <Users className="h-4 w-4 mr-2 text-indigo-500" />
            <span>{event.availableSeats} seats left of {event.capacity}</span>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="text-xs text-gray-400">
            By <span className="font-medium text-gray-600">{event.organizer}</span>
          </div>
          <Link
            to={`/events/${event.id}`}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              isSoldOut
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white'
            }`}
          >
            {isSoldOut ? 'Sold Out' : 'Book Now'}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
