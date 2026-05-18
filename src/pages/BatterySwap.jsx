import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Battery, 
  MapPin, 
  Clock,
  Zap,
  Smartphone,
  Shield,
  CheckCircle,
  ArrowRight,
  Phone,
  Users
} from 'lucide-react';

const BatterySwap = () => {
  const [selectedPlan, setSelectedPlan] = useState('basic');

  const swapStations = [
    {
      id: 1,
      name: "Douala Central Station",
      location: "Akwa District, Douala",
      coordinates: "4.0483° N, 9.7043° E",
      status: "active",
      capacity: 50,
      available: 23,
      hours: "24/7",
      features: ["Covered", "Security", "Parking", "Rest Area"]
    },
    {
      id: 2,
      name: "Bonaberi Station",
      location: "Bonaberi, Douala",
      coordinates: "4.0583° N, 9.6943° E",
      status: "active",
      capacity: 30,
      available: 12,
      hours: "24/7",
      features: ["Covered", "Security", "Parking"]
    },
    {
      id: 3,
      name: "Bepanda Station",
      location: "Bepanda, Douala",
      coordinates: "4.0383° N, 9.7143° E",
      status: "active",
      capacity: 40,
      available: 18,
      hours: "24/7",
      features: ["Covered", "Security", "Parking", "Cafe"]
    },
    {
      id: 4,
      name: "Makea Station",
      location: "Makea, Douala",
      coordinates: "4.0683° N, 9.6843° E",
      status: "coming-soon",
      capacity: 35,
      available: 0,
      hours: "24/7",
      features: ["Covered", "Security", "Parking"]
    },
    {
      id: 5,
      name: "Logbessou Station",
      location: "Logbessou, Douala",
      coordinates: "4.0283° N, 9.7243° E",
      status: "coming-soon",
      capacity: 25,
      available: 0,
      hours: "24/7",
      features: ["Covered", "Security", "Parking"]
    }
  ];

  const subscriptionPlans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: '10,000 FCFA/month',
      swaps: '10 swaps',
      features: [
        '10 battery swaps per month',
        'Access to all stations',
        'Mobile app integration',
        'Basic support',
        '1 additional rider'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional Plan',
      price: '25,000 FCFA/month',
      swaps: '30 swaps',
      features: [
        '30 battery swaps per month',
        'Priority access at stations',
        'Advanced mobile app features',
        'Priority support',
        '3 additional riders',
        'Route optimization'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Plan',
      price: '50,000 FCFA/month',
      swaps: 'Unlimited',
      features: [
        'Unlimited battery swaps',
        'VIP access at all stations',
        'Full fleet management',
        'Dedicated account manager',
        'Unlimited riders',
        'Advanced analytics',
        'Custom reporting'
      ],
      popular: false
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Locate Station",
      description: "Find the nearest battery swap station using our mobile app or website",
      icon: <MapPin className="w-8 h-8" />
    },
    {
      step: "2",
      title: "Scan QR Code",
      description: "Scan the station's QR code to authenticate and start the swapping process",
      icon: <Smartphone className="w-8 h-8" />
    },
    {
      step: "3",
      title: "Swap Battery",
      description: "Remove your depleted battery and insert a fully charged one in under 2 minutes",
      icon: <Battery className="w-8 h-8" />
    },
    {
      step: "4",
      title: "Ride On",
      description: "Continue your journey with a fresh battery and extended range",
      icon: <Zap className="w-8 h-8" />
    }
  ];

  const benefits = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "2-Minute Swap",
      description: "Exchange your battery in just 2 minutes - faster than charging"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "25+ Stations",
      description: "Growing network across Douala and expanding to other cities"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Assured",
      description: "All batteries tested and maintained to highest standards"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Smart App",
      description: "Real-time station availability and mobile payment integration"
    }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-electric-blue to-electric-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Battery <span className="text-sustainable-green">Swap Network</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-200 mb-8">
              Never wait for charging again. Our network of battery swapping stations provides 
              unlimited range for your electric motorcycle in just 2 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary bg-white text-electric-blue hover:bg-gray-100">
                <Smartphone className="w-5 h-5 inline mr-2" />
                Download App
              </button>
              <button className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue">
                View Station Map
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Battery <span className="gradient-text">Swapping Works</span>
            </h2>
            <p className="text-xl text-gray-600">Simple, fast, and convenient process</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-electric-blue rounded-full flex items-center justify-center text-white mx-auto mb-6">
                  {step.icon}
                </div>
                <div className="text-2xl font-bold text-electric-blue mb-3">{step.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Station Network */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Station Network</span>
            </h2>
            <p className="text-xl text-gray-600">Strategically located across Douala for maximum convenience</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {swapStations.map((station, index) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{station.name}</h3>
                    <p className="text-sm text-gray-600 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {station.location}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    station.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {station.status === 'active' ? 'Active' : 'Coming Soon'}
                  </div>
                </div>

                {station.status === 'active' && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Available Batteries</span>
                      <span className="font-semibold">{station.available}/{station.capacity}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-sustainable-green h-2 rounded-full"
                        style={{ width: `${(station.available / station.capacity) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    {station.hours}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {station.features.map((feature, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>

                {station.status === 'active' ? (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${station.coordinates}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-primary text-sm flex items-center justify-center"
                  >
                    Get Directions
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                ) : (
                  <a
                    href={`https://wa.me/237673039354?text=Hello, I'm interested in being notified when the ${station.name} becomes available. Please contact me when it opens.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-secondary text-sm flex items-center justify-center"
                  >
                    Notify When Available
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="gradient-text">Battery Swapping?</span>
            </h2>
            <p className="text-xl text-gray-600">Experience the future of electric mobility</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-sustainable-green rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Subscription <span className="gradient-text">Plans</span>
            </h2>
            <p className="text-xl text-gray-600">Choose the plan that fits your riding needs</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white rounded-xl p-8 shadow-lg ${
                  plan.popular ? 'ring-2 ring-electric-blue' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-electric-blue text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-electric-blue mb-2">{plan.price}</div>
                  <div className="text-gray-600">{plan.swaps}</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-sustainable-green flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/237673039354?text=Hello, I'm interested in the ${plan.name} for ${plan.price}. This plan includes ${plan.swaps} with the following features: ${plan.features.slice(0, 3).join(', ')}. Please provide more information.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center ${
                    plan.popular
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-electric-blue to-sustainable-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready for Unlimited Range?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join the battery swapping revolution and never worry about charging time again.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/237673039354?text=Hello, I'm interested in downloading the mobile app for battery swapping." target="_blank" rel="noopener noreferrer" className="btn-primary bg-white text-electric-blue hover:bg-gray-100 flex items-center justify-center">
                <Smartphone className="w-5 h-5 inline mr-2" />
                Download Mobile App
              </a>
              <a href="tel:+237673039354" className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue flex items-center justify-center">
                <Phone className="w-5 h-5 inline mr-2" />
                Contact Sales
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BatterySwap;
