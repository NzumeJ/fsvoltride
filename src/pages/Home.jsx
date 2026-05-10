import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Battery, 
  MapPin, 
  Shield, 
  DollarSign, 
  Users,
  ChevronRight,
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import BikeShowcaseSection from '../components/BikeShowcaseSection';
import BackgroundBike from '../components/BackgroundBike';

const Home = () => {
  const services = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Electric Motorcycles",
      description: "High-performance eco-friendly motorcycles for urban commuting",
      color: "bg-electric-blue"
    },
    {
      icon: <Battery className="w-8 h-8" />,
      title: "Battery Swapping",
      description: "Quick battery exchange stations for unlimited range",
      color: "bg-sustainable-green"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "GPS Tracking",
      description: "Advanced security and fleet monitoring solutions",
      color: "bg-purple-600"
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Work & Pay",
      description: "Flexible installment plans for easy ownership",
      color: "bg-orange-500"
    }
  ];

  const features = [
    "Zero Emissions - 100% Electric",
    "Cost Effective - Save 70% on fuel",
    "Low Maintenance - Fewer moving parts",
    "Quiet Operation - Noise-free riding",
    "Fast Charging - Quick battery swaps",
    "Durable Design - Built for African roads"
  ];

  const testimonials = [
    {
      name: "Jean-Pierre M.",
      role: "Delivery Rider",
      content: "FS VOLTRIDE transformed my business. I save so much on fuel and maintenance. The work & pay plan made it affordable!",
      rating: 5
    },
    {
      name: "Sarah T.",
      role: "Urban Commuter",
      content: "Best investment I've made! Quiet, reliable, and perfect for Douala traffic. The battery swap network is incredibly convenient.",
      rating: 5
    },
    {
      name: "Michael K.",
      role: "Fleet Manager",
      content: "Our delivery fleet is now 100% electric. The GPS tracking and battery solutions have streamlined our operations completely.",
      rating: 5
    }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-electric-blue to-electric-dark text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        
        {/* 3D Background Bike */}
        <BackgroundBike className="opacity-60" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center relative z-10"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Powering the Future of
              <span className="block text-sustainable-green">Mobility in Cameroon</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
              Experience the revolution in urban transportation with our eco-friendly electric motorcycles, 
              smart battery solutions, and flexible payment plans.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary bg-white text-electric-blue hover:bg-gray-100">
                Buy Now
              </Link>
              <Link to="/work-pay" className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue">
                Work & Pay Program
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                  fill="white"></path>
          </svg>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive electric mobility solutions designed for Cameroon's urban landscape
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg card-hover cursor-pointer"
              >
                <div className={`${service.color} w-16 h-16 rounded-lg flex items-center justify-center text-white mb-4`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bike Showcase Section */}
      <BikeShowcaseSection />

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose <span className="gradient-text">FS VOLTRIDE</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We're not just selling electric motorcycles – we're providing a complete mobility ecosystem 
                designed for the unique needs of Cameroon's urban environment.
              </p>
              
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-sustainable-green flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-electric-blue to-sustainable-green rounded-2xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">70%</div>
                    <div className="text-sm opacity-90">Fuel Savings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">0%</div>
                    <div className="text-sm opacity-90">Emissions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">24/7</div>
                    <div className="text-sm opacity-90">Support</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">2min</div>
                    <div className="text-sm opacity-90">Battery Swap</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our <span className="gradient-text">Customers Say</span>
            </h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied riders across Cameroon</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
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
              Ready to Join the Electric Revolution?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Start your journey towards sustainable, cost-effective urban mobility today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary bg-white text-electric-blue hover:bg-gray-100">
                Get Started Now
              </Link>
              <Link to="/products" className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue">
                View Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
