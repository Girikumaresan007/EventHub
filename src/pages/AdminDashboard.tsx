import React from 'react';
import { motion } from 'motion/react';
import { Trash2, Users, Calendar, Mail, Search, Filter, MessageSquare, CheckCircle, Clock } from 'lucide-react';
import { MOCK_BOOKINGS, MOCK_CONTACT_REQUESTS } from '../mockData';
import { Booking, ContactRequest } from '../types';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const [bookings, setBookings] = React.useState<Booking[]>(MOCK_BOOKINGS);
  const [contactRequests, setContactRequests] = React.useState<ContactRequest[]>(MOCK_CONTACT_REQUESTS);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<'bookings' | 'requests'>('bookings');

  const handleDeleteBooking = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
    toast.success('Booking deleted successfully');
  };

  const handleResolveRequest = (id: string) => {
    setContactRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status: 'RESOLVED' } : req
    ));
    toast.success('Request marked as resolved');
  };

  const filteredBookings = bookings.filter(booking => 
    booking.attendeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.eventTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.attendeeEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredRequests = contactRequests.filter(req => 
    req.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage all event bookings and attendee details</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Bookings', value: bookings.length, icon: Calendar, color: 'bg-blue-500' },
            { label: 'Total Attendees', value: new Set(bookings.map(b => b.attendeeEmail)).size, icon: Users, color: 'bg-green-500' },
            { label: 'Contact Requests', value: contactRequests.filter(r => r.status === 'PENDING').length, icon: MessageSquare, color: 'bg-orange-500' },
            { label: 'Total Revenue', value: `₹${bookings.reduce((acc, b) => acc + b.amount, 0).toLocaleString()}`, icon: Search, color: 'bg-purple-500' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4"
            >
              <div className={`${stat.color} p-3 rounded-2xl text-white`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'bookings'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            Bookings
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              activeTab === 'requests'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            Contact Requests
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {activeTab === 'bookings' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-bottom border-gray-100">
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">Attendee</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">Event</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredBookings.length > 0 ? (
                    filteredBookings.map((booking, idx) => (
                      <motion.tr
                        key={booking.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="hover:bg-gray-50 transition-all group"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                              {booking.attendeeName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900">{booking.attendeeName}</p>
                              <div className="flex items-center text-xs text-gray-500">
                                <Mail className="h-3 w-3 mr-1" />
                                {booking.attendeeEmail}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-gray-900">{booking.eventTitle}</p>
                          <p className="text-xs text-gray-500">ID: {booking.eventId}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-600">{booking.bookingDate}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-gray-900">₹{booking.amount}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDeleteBooking(booking.id)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                        No bookings found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-bottom border-gray-100">
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">User</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">Message</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-600 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredRequests.length > 0 ? (
                    filteredRequests.map((req, idx) => (
                      <motion.tr
                        key={req.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="hover:bg-gray-50 transition-all group"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
                              {req.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900">{req.name}</p>
                              <div className="flex items-center text-xs text-gray-500">
                                <Mail className="h-3 w-3 mr-1" />
                                {req.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 max-w-xs">
                          {req.eventName && (
                            <p className="text-xs font-bold text-indigo-600 mb-1">Event: {req.eventName}</p>
                          )}
                          <p className="text-sm text-gray-600 line-clamp-2">{req.description}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-600">{req.date}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center w-fit space-x-1 ${
                            req.status === 'PENDING' 
                              ? 'bg-orange-100 text-orange-700' 
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {req.status === 'PENDING' ? <Clock className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                            <span>{req.status}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {req.status === 'PENDING' && (
                            <button
                              onClick={() => handleResolveRequest(req.id)}
                              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                              title="Mark as Resolved"
                            >
                              <CheckCircle className="h-5 w-5" />
                            </button>
                          )}
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                        No contact requests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
