import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Clock, Share2, Heart, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_EVENTS } from '../mockData';
import { formatCurrency, formatDate } from '../lib/utils';
import { toast } from 'sonner';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = MOCK_EVENTS.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Event not found</h2>
        <Link to="/events" className="text-indigo-600 font-bold hover:underline">
          Back to Events
        </Link>
      </div>
    );
  }

  const isSoldOut = event.availableSeats === 0 || event.status === 'SOLD_OUT';

  const handleBookNow = () => {
    if (isSoldOut) return;
    navigate(`/booking/${event.id}`);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Header */}
      <div className="relative h-[50vh] min-h-[400px] w-full">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>

        <div className="absolute top-8 left-4 sm:left-8">
          <Link
            to="/events"
            className="flex items-center space-x-2 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-bold">Back</span>
          </Link>
        </div>

        <div className="absolute bottom-12 left-0 w-full px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider">
                {event.category}
              </span>
              {isSoldOut && (
                <span className="px-3 py-1 rounded-full bg-red-500 text-white text-xs font-bold uppercase tracking-wider">
                  Sold Out
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About this Event</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-8">
                {event.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-indigo-50 p-3 rounded-2xl">
                    <MapPin className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Location</h4>
                    <p className="text-gray-600">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-indigo-50 p-3 rounded-2xl">
                    <Calendar className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Date & Time</h4>
                    <p className="text-gray-600">{formatDate(event.date)} • {event.time}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-indigo-50 p-3 rounded-2xl">
                    <Clock className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Duration</h4>
                    <p className="text-gray-600">Approx. 3-4 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-indigo-50 p-3 rounded-2xl">
                    <ShieldCheck className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Verified Event</h4>
                    <p className="text-gray-600">Organized by {event.organizer}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h2>
              <ul className="space-y-4">
                {[
                  'Full access to the event venue',
                  'Complimentary refreshments',
                  'Networking session with speakers',
                  'Digital certificate of participation',
                  'Event souvenir pack'
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-gray-600">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-500 font-medium">Ticket Price</span>
                  <span className="text-3xl font-extrabold text-indigo-600">{formatCurrency(event.price)}</span>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Available Seats</span>
                    <span className="font-bold text-gray-900">{event.availableSeats} / {event.capacity}</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full transition-all duration-500"
                      style={{ width: `${(event.availableSeats / event.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <button
                  onClick={handleBookNow}
                  disabled={isSoldOut}
                  className={`w-full py-4 rounded-2xl font-bold text-lg transition-all mb-4 ${
                    isSoldOut
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-200'
                  }`}
                >
                  {isSoldOut ? 'Sold Out' : 'Book Tickets Now'}
                </button>

                <div className="flex gap-4">
                  <button
                    onClick={handleShare}
                    className="flex-1 flex items-center justify-center space-x-2 py-3 border-2 border-gray-100 rounded-xl hover:border-indigo-600 transition-all text-gray-600 font-bold"
                  >
                    <Share2 className="h-4 w-4" />
                    <span>Share</span>
                  </button>
                  <button className="flex-1 flex items-center justify-center space-x-2 py-3 border-2 border-gray-100 rounded-xl hover:border-red-500 hover:text-red-500 transition-all text-gray-600 font-bold">
                    <Heart className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                </div>
              </div>

              <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
                <h4 className="font-bold text-indigo-900 mb-2">Need Help?</h4>
                <p className="text-sm text-indigo-700 mb-4">
                  Have questions about this event? Contact the organizer directly.
                </p>
                <button className="text-indigo-600 font-bold text-sm hover:underline">
                  Contact Organizer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
