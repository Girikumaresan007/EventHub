import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, CreditCard, ShieldCheck, ArrowLeft, Info, Calendar } from 'lucide-react';
import { getEventById } from "../services/api";
import { formatCurrency, formatDate } from '../lib/utils';
import { toast } from 'sonner';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
const [event, setEvent] = React.useState(null);

React.useEffect(() => {
  loadEvent();
}, [id]);

const loadEvent = async () => {
  try {
    const data = await getEventById(Number(id));
    setEvent(data);
  } catch (err) {
    console.error(err);
  }
};
  const [step, setStep] = React.useState(1);
  const [isProcessing, setIsProcessing] = React.useState(false);

 if (!event) {
  return <div className="text-center mt-20 text-xl">Loading...</div>;
}

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      toast.success('Booking successful! Check your email for tickets.');
      navigate('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Booking Steps */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Progress Bar */}
              <div className="bg-gray-50 px-8 py-4 border-b border-gray-100 flex justify-between items-center">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      step >= i ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}>
                      {step > i ? <CheckCircle2 className="h-5 w-5" /> : i}
                    </div>
                    {i < 3 && <div className={`w-12 h-1 mx-2 rounded ${step > i ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>}
                  </div>
                ))}
              </div>

              <div className="p-8 md:p-12">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Attendee Information</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                          <input type="text" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                          <input type="text" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                        <input type="email" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                        <input type="tel" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                      </div>
                    </div>
                    <button onClick={handleNext} className="w-full mt-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all">
                      Continue to Payment
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Details</h2>
                    <div className="space-y-6">
                      <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center mb-6">
                        <CreditCard className="h-6 w-6 text-indigo-600 mr-3" />
                        <span className="text-indigo-900 font-medium">Secure Credit/Debit Card Payment</span>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Card Number</label>
                        <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Expiry Date</label>
                          <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">CVV</label>
                          <input type="text" placeholder="XXX" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4 mt-10">
                      <button onClick={handleBack} className="flex-1 py-4 border-2 border-gray-100 rounded-2xl font-bold text-gray-600 hover:bg-gray-50 transition-all">
                        Back
                      </button>
                      <button onClick={handleNext} className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all">
                        Review Order
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Review & Confirm</h2>
                    <div className="bg-gray-50 p-6 rounded-2xl space-y-4 mb-8">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Event</span>
                        <span className="font-bold text-gray-900">{event.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Tickets</span>
                        <span className="font-bold text-gray-900">1 x General Admission</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Subtotal</span>
                        <span className="font-bold text-gray-900">{formatCurrency(event.price)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Booking Fee</span>
                        <span className="font-bold text-gray-900">{formatCurrency(25)}</span>
                      </div>
                      <div className="pt-4 border-t border-gray-200 flex justify-between">
                        <span className="text-lg font-bold text-gray-900">Total</span>
                        <span className="text-2xl font-extrabold text-indigo-600">{formatCurrency(event.price + 25)}</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 mb-8 text-sm text-gray-500">
                      <ShieldCheck className="h-5 w-5 text-green-500 shrink-0" />
                      <p>By clicking "Confirm Booking", you agree to our Terms of Service and Privacy Policy. All tickets are non-refundable.</p>
                    </div>

                    <div className="flex gap-4">
                      <button onClick={handleBack} className="flex-1 py-4 border-2 border-gray-100 rounded-2xl font-bold text-gray-600 hover:bg-gray-50 transition-all">
                        Back
                      </button>
                      <button
                        onClick={handleComplete}
                        disabled={isProcessing}
                        className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center"
                      >
                        {isProcessing ? 'Processing...' : 'Confirm Booking'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
              <div className="flex items-center space-x-4 mb-6">
                <img src={event.imageUrl} alt={event.title} className="w-20 h-20 rounded-xl object-cover" />
                <div>
                  <h4 className="font-bold text-gray-900 line-clamp-1">{event.title}</h4>
                  <p className="text-sm text-gray-500">{event.location}</p>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-100">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2 text-indigo-500" />
                  <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Info className="h-4 w-4 mr-2 text-indigo-500" />
                  <span>Starts at {event.time}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
