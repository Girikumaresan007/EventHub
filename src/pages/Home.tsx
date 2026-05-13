import React from 'react';
import { motion } from 'framer-motion'; 
import { ArrowRight, Search, MapPin, Calendar, Star, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { useAuth } from '../contexts/AuthContext';
import { getEvents } from "../services/api";
export default function Home() {
  const { isAdmin } = useAuth();
 const [featuredEvents, setFeaturedEvents] = React.useState([]);
  React.useEffect(() => {
    loadFeaturedEvents();
  }, []);

  const loadFeaturedEvents = async () => {
    try {
      const data = await getEvents();

      const latest = data
        .sort((a, b) => b.id - a.id) // latest events first
        .slice(0, 3); // only 3

      setFeaturedEvents(latest);

    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 opacity-70"></div>
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-200 rounded-full blur-[120px] opacity-30"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200 rounded-full blur-[120px] opacity-30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold mb-6">
                ✨ Discover the Extraordinary
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
                Your Next Great <br />
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Experience
                </span> Starts Here
              </h1>
              <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
                Join thousands of people discovering incredible events. From intimate workshops to massive festivals, find exactly what you're looking for.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/events"
                  className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center group"
                >
                  Explore Events
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin/create"
                    className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold text-lg hover:border-indigo-600 transition-all flex items-center justify-center"
                  >
                    Host an Event
                  </Link>
                )}
              </div>

              <div className="mt-12 flex items-center space-x-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      className="h-10 w-10 rounded-full border-2 border-white object-cover"
                      src={`https://i.pravatar.cc/150?u=${i}`}
                      alt="User"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  <span className="font-bold text-gray-900">10k+</span> people already joined
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000"
                  alt="Event Hero"
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-2xl shadow-xl border border-gray-50 flex items-center space-x-4">
                <div className="bg-green-100 p-3 rounded-xl">
                  <Star className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Top Rated</p>
                  <p className="font-bold text-gray-900">4.9/5 Experience</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose EventHub?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We provide the best tools for both organizers and attendees to make every event a success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Instant Booking', desc: 'Secure your spot in seconds with our lightning-fast checkout process.', color: 'bg-yellow-100 text-yellow-600' },
              { icon: Shield, title: 'Secure Payments', desc: 'Your transactions are protected by industry-leading security protocols.', color: 'bg-blue-100 text-blue-600' },
              { icon: Star, title: 'Premium Support', desc: 'Our team is available 24/7 to help you with any questions or issues.', color: 'bg-purple-100 text-purple-600' },
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all">
                <div className={`${feature.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Events</h2>
              <p className="text-gray-600">Hand-picked experiences you don't want to miss.</p>
            </div>
            <Link to="/events" className="text-indigo-600 font-bold hover:text-indigo-700 flex items-center">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-600 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full -ml-32 -mb-32 blur-3xl"></div>

            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to host your own event?</h2>
              <p className="text-indigo-100 text-lg mb-10">
                Join our community of organizers and start creating memorable experiences today. We provide all the tools you need to succeed.
              </p>
              <Link
                to="/admin/create"
                className="px-10 py-5 bg-white text-indigo-600 rounded-2xl font-bold text-xl hover:bg-indigo-50 transition-all shadow-2xl"
              >
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
