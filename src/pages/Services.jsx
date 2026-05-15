import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Battery, 
  MapPin, 
  DollarSign,
  Wrench,
  Package,
  Users,
  Shield,
  Clock,
  Phone,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <Zap className="w-12 h-12" />,
      title: "Direct Sales",
      subtitle: "Full Payment Purchase",
      description: "Own your electric motorcycle outright with our direct sales program. Choose from our range of models and pay in full for immediate ownership.",
      features: [
        "Immediate ownership",
        "Full warranty coverage",
        "Free first service",
        "Priority support",
        "Discount on accessories"
      ],
      color: "bg-electric-blue",
      price: "Starting from 350,000 FCFA",
      popular: true
    },
    {
      id: 2,
      icon: <DollarSign className="w-12 h-12" />,
      title: "Work & Pay System",
      subtitle: "Flexible Installment Plan",
      description: "Our innovative Work & Pay program allows you to start earning immediately while paying for your motorcycle in manageable installments.",
      features: [
        "Low down payment",
        "Flexible payment terms",
        "No credit checks required",
        "Insurance included",
        "Maintenance support"
      ],
      color: "bg-sustainable-green",
      price: "Starting from 50,000 FCFA down payment",
      popular: true
    },
    {
      id: 3,
      icon: <MapPin className="w-12 h-12" />,
      title: "GPS Tracking Services",
      subtitle: "Security & Fleet Monitoring",
      description: "Advanced GPS tracking solutions for individual riders and fleet operators. Real-time monitoring, anti-theft protection, and route optimization.",
      features: [
        "Real-time location tracking",
        "Anti-theft alerts",
        "Route history and analytics",
        "Geofencing capabilities",
        "Mobile app monitoring"
      ],
      color: "bg-purple-600",
      price: "Starting from 5,000 FCFA/month"
    },
    {
      id: 4,
      icon: <Battery className="w-12 h-12" />,
      title: "Battery Swapping Stations",
      subtitle: "Unlimited Range Solution",
      description: "Never wait for charging again. Our network of battery swapping stations allows you to exchange depleted batteries for fully charged ones in minutes.",
      features: [
        "2-minute battery swap",
        "24/7 station access",
        "Mobile app integration",
        "Subscription plans available",
        "Station coverage map"
      ],
      color: "bg-orange-500",
      price: "Starting from 10,000 FCFA/month"
    },
    {
      id: 5,
      icon: <Package className="w-12 h-12" />,
      title: "Battery Sales",
      subtitle: "Standalone Battery Purchase",
      description: "Purchase high-quality lithium batteries separately for replacement or backup. Compatible with all our motorcycle models.",
      features: [
        "Lithium-ion technology",
        "Long lifespan (2000+ cycles)",
        "Fast charging capability",
        "Built-in BMS protection",
        "Manufacturer warranty"
      ],
      color: "bg-red-500",
      price: "Starting from 120,000 FCFA"
    },
    {
      id: 6,
      icon: <Users className="w-12 h-12" />,
      title: "Motorcycle Rentals",
      subtitle: "Short-term & Long-term Leasing",
      description: "Flexible rental options for tourists, temporary workers, or businesses needing additional vehicles. Daily, weekly, and monthly rates available.",
      features: [
        "Flexible rental periods",
        "Insurance included",
        "Maintenance covered",
        "24/7 roadside assistance",
        "Multiple models available"
      ],
      color: "bg-indigo-600",
      price: "Starting from 5,000 FCFA/day"
    },
    {
      id: 7,
      icon: <Wrench className="w-12 h-12" />,
      title: "Maintenance & Repair",
      subtitle: "Professional Service Center",
      description: "Expert maintenance and repair services for all electric motorcycles. Certified technicians with genuine parts and competitive pricing.",
      features: [
        "Certified technicians",
        "Genuine spare parts",
        "Quick turnaround time",
        "Warranty on repairs",
        "Pickup and drop-off service"
      ],
      color: "bg-teal-600",
      price: "Starting from 10,000 FCFA"
    },
    {
      id: 8,
      icon: <Package className="w-12 h-12" />,
      title: "Spare Parts & Accessories",
      subtitle: "Complete Parts Inventory",
      description: "Comprehensive inventory of spare parts, accessories, and customization options. All parts are genuine and covered by warranty.",
      features: [
        "Genuine parts only",
        "Wide selection available",
        "Expert installation service",
        "Warranty coverage",
        "Online ordering available"
      ],
      color: "bg-pink-600",
      price: "Various prices available"
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Consultation",
      description: "Discuss your needs and requirements with our experts"
    },
    {
      step: "2", 
      title: "Selection",
      description: "Choose the right service plan or product for you"
    },
    {
      step: "3",
      title: "Documentation",
      description: "Complete necessary paperwork and agreements"
    },
    {
      step: "4",
      title: "Delivery/Setup",
      description: "Receive your motorcycle or service activation"
    },
    {
      step: "5",
      title: "Support",
      description: "Ongoing support and maintenance throughout your journey"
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
              Our <span className="text-sustainable-green">Services</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-200">
              Comprehensive electric mobility solutions tailored for individuals, businesses, and fleet operators in Cameroon.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete <span className="gradient-text">Mobility Solutions</span>
            </h2>
            <p className="text-xl text-gray-600">Everything you need for electric mobility in one place</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-white rounded-xl shadow-lg overflow-hidden card-hover"
              >
                {service.popular && (
                  <div className="absolute top-0 right-0 bg-sustainable-green text-white px-3 py-1 text-sm font-semibold z-10">
                    Popular
                  </div>
                )}
                
                <div className="p-8">
                  <div className={`${service.color} w-20 h-20 rounded-2xl flex items-center justify-center text-white mb-6`}>
                    {service.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-electric-blue font-semibold mb-4">{service.subtitle}</p>
                  
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-sustainable-green flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="text-lg font-bold text-gray-900 mb-4">{service.price}</div>
                    <a href={`https://wa.me/237673039354?text=Hello, I'm interested in learning more about your ${service.title} service.`} target="_blank" rel="noopener noreferrer" className="w-full btn-primary flex items-center justify-center">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-xl text-gray-600">Simple steps to get started with our services</p>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-electric-blue transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center relative"
                >
                  <div className="w-16 h-16 bg-electric-blue text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 relative z-10">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Solutions Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-electric-blue to-sustainable-green rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Fleet Solutions for Businesses
                </h2>
                <p className="text-lg mb-6 text-gray-200">
                  Transform your delivery or logistics business with our comprehensive fleet management solutions. 
                  Reduce costs, improve efficiency, and go green with electric motorcycles.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-sustainable-green" />
                    <span>Custom fleet packages</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-sustainable-green" />
                    <span>Volume discounts available</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-sustainable-green" />
                    <span>Dedicated account manager</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-sustainable-green" />
                    <span>Priority maintenance service</span>
                  </li>
                </ul>
                <a href="https://wa.me/237673039354?text=Hello, I'm interested in your Fleet Solutions for businesses." target="_blank" rel="noopener noreferrer" className="btn-primary bg-white text-electric-blue hover:bg-gray-100 flex items-center justify-center">
                  Explore Fleet Solutions
                </a>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-2 gap-6"
              >
                <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold mb-2">70%</div>
                  <div className="text-sm">Cost Savings</div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold mb-2">0%</div>
                  <div className="text-sm">Emissions</div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold mb-2">24/7</div>
                  <div className="text-sm">Support</div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold mb-2">10+</div>
                  <div className="text-sm">Fleet Clients</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Need Help <span className="gradient-text">Choosing?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Our team of experts is ready to help you find the perfect solution for your mobility needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+237673039354" className="btn-primary flex items-center justify-center">
                <Phone className="w-5 h-5 mr-2" />
                Call Us Now
              </a>
              <a href="/contact" className="btn-secondary flex items-center justify-center">
                Schedule Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
