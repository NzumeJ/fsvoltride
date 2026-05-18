import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  MapPin, 
  Battery,
  Shield,
  TrendingUp,
  Clock,
  Phone,
  CheckCircle,
  BarChart3,
  Truck,
  Package,
  Calculator,
  ArrowRight,
  Star
} from 'lucide-react';

const Fleet = () => {
  const [selectedService, setSelectedService] = useState('delivery');

  const fleetServices = [
    {
      id: 'delivery',
      name: 'Delivery & Logistics',
      icon: <Package className="w-12 h-12" />,
      description: 'Complete electric fleet solutions for delivery companies and logistics providers',
      features: [
        'Custom fleet sizing',
        'Route optimization software',
        'Driver training programs',
        'Maintenance scheduling',
        'Performance analytics',
        '24/7 roadside assistance'
      ],
      benefits: [
        '70% reduction in fuel costs',
        'Zero emissions compliance',
        'Lower maintenance overhead',
        'Enhanced brand image',
        'Government incentives'
      ]
    },
    {
      id: 'ride-sharing',
      name: 'Ride-Sharing Services',
      icon: <Users className="w-12 h-12" />,
      description: 'Electric motorcycles optimized for ride-sharing and taxi services',
      features: [
        'Passenger safety features',
        'Driver comfort design',
        'Digital payment integration',
        'GPS tracking system',
        'Insurance packages',
        'Driver onboarding support'
      ],
      benefits: [
        'Higher profit margins',
        'Competitive pricing advantage',
        'Eco-friendly branding',
        'Customer preference for green rides',
        'Regulatory compliance'
      ]
    },
    {
      id: 'corporate',
      name: 'Corporate Mobility',
      icon: <Truck className="w-12 h-12" />,
      description: 'Corporate transportation solutions for employee mobility and business operations',
      features: [
        'Employee transport fleets',
        'Business trip vehicles',
        'Executive transport options',
        'Fleet management dashboard',
        'Cost tracking tools',
        'Custom branding options'
      ],
      benefits: [
        'Corporate social responsibility',
        'Employee satisfaction',
        'Predictable operational costs',
        'Sustainability reporting',
        'Tax benefits'
      ]
    }
  ];

  const fleetPackages = [
    {
      name: 'Starter Fleet',
      size: '5-10 motorcycles',
      price: 'Contact for pricing',
      setupTime: '2 weeks',
      features: [
        'Basic fleet setup',
        'Standard motorcycles',
        'Basic GPS tracking',
        'Monthly maintenance',
        'Driver training (basic)',
        'Phone support'
      ],
      idealFor: 'Small businesses, startups'
    },
    {
      name: 'Professional Fleet',
      size: '11-50 motorcycles',
      price: 'Contact for pricing',
      setupTime: '3 weeks',
      features: [
        'Advanced fleet setup',
        'Premium motorcycles',
        'Advanced GPS & analytics',
        'Bi-weekly maintenance',
        'Comprehensive driver training',
        'Priority support',
        'Route optimization software'
      ],
      idealFor: 'Growing delivery companies, ride-sharing services',
      popular: true
    },
    {
      name: 'Enterprise Fleet',
      size: '50+ motorcycles',
      price: 'Contact for pricing',
      setupTime: '4 weeks',
      features: [
        'Custom fleet solution',
        'Premium + custom motorcycles',
        'Enterprise fleet management',
        'Weekly maintenance',
        'Advanced driver training',
        'Dedicated account manager',
        'Custom software integration',
        'Performance analytics dashboard',
        '24/7 support'
      ],
      idealFor: 'Large corporations, logistics companies'
    }
  ];

  const caseStudies = [
    {
      company: 'Douala Express Delivery',
      industry: 'Logistics & Delivery',
      fleetSize: '25 motorcycles',
      results: {
        fuelSavings: '75%',
        costReduction: '68%',
        efficiency: '45%',
        satisfaction: '92%'
      },
      quote: 'Switching to FS VOLTRIDE electric fleet transformed our business. We\'re saving thousands monthly while improving our service quality.'
    },
    {
      company: 'Cameroon Food Connect',
      industry: 'Food Delivery',
      fleetSize: '15 motorcycles',
      results: {
        fuelSavings: '80%',
        costReduction: '72%',
        efficiency: '50%',
        satisfaction: '95%'
      },
      quote: 'Our delivery times improved by 50% with electric motorcycles. Customers love the eco-friendly approach and our costs dropped dramatically.'
    },
    {
      company: 'City Ride Services',
      industry: 'Ride-Sharing',
      fleetSize: '40 motorcycles',
      results: {
        fuelSavings: '70%',
        costReduction: '65%',
        efficiency: '40%',
        satisfaction: '88%'
      },
      quote: 'The electric fleet gave us a competitive edge. Riders prefer our quiet, clean motorcycles and our profits have never been better.'
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Consultation",
      description: "Analyze your business needs and requirements",
      duration: "1-2 days"
    },
    {
      step: "2",
      title: "Custom Proposal",
      description: "Receive tailored fleet solution proposal",
      duration: "3-5 days"
    },
    {
      step: "3",
      title: "Agreement",
      description: "Finalize terms and service level agreements",
      duration: "2-3 days"
    },
    {
      step: "4",
      title: "Setup & Training",
      description: "Fleet deployment and driver training",
      duration: "2-4 weeks"
    },
    {
      step: "5",
      title: "Ongoing Support",
      description: "Continuous support and optimization",
      duration: "Ongoing"
    }
  ];

  const roiCalculator = {
    currentFleetSize: 20,
    currentFuelCost: 150000, // per month
    currentMaintenance: 50000, // per month
    electricFleetSavings: 0.75, // 75% fuel savings
    maintenanceSavings: 0.60, // 60% maintenance savings
    monthlySavings: 0,
    annualSavings: 0
  };

  const ROICalculator = () => {
    const [fleetSize, setFleetSize] = useState(20);
    const [fuelCost, setFuelCost] = useState(150000);
    const [maintenance, setMaintenance] = useState(50000);

    const monthlySavings = (fuelCost * 0.75) + (maintenance * 0.60);
    const annualSavings = monthlySavings * 12;

    return (
      <div className="bg-gradient-to-r from-electric-blue to-sustainable-green rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-6 text-center">ROI Calculator</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium mb-2">Fleet Size</label>
            <input
              type="number"
              value={fleetSize}
              onChange={(e) => setFleetSize(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 rounded-lg text-gray-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Monthly Fuel Cost (FCFA)</label>
            <input
              type="number"
              value={fuelCost}
              onChange={(e) => setFuelCost(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 rounded-lg text-gray-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Monthly Maintenance (FCFA)</label>
            <input
              type="number"
              value={maintenance}
              onChange={(e) => setMaintenance(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 rounded-lg text-gray-900"
            />
          </div>
          <div className="flex items-end">
            <a
              href={`https://wa.me/237673039354?text=Hello, I've calculated my potential savings with your ROI calculator. Fleet size: ${fleetSize}, Monthly fuel cost: ${fuelCost.toLocaleString()} FCFA, Monthly maintenance: ${maintenance.toLocaleString()} FCFA. Estimated monthly savings: ${monthlySavings.toLocaleString()} FCFA, Annual savings: ${annualSavings.toLocaleString()} FCFA. Please provide more information.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-primary bg-white text-electric-blue hover:bg-gray-100 flex items-center justify-center"
            >
              Calculate Savings
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold mb-2">
              {monthlySavings.toLocaleString()} FCFA
            </div>
            <div className="text-sm opacity-90">Monthly Savings</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">
              {annualSavings.toLocaleString()} FCFA
            </div>
            <div className="text-sm opacity-90">Annual Savings</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">
              {Math.round((annualSavings / (fleetSize * 450000)) * 100)}%
            </div>
            <div className="text-sm opacity-90">ROI in First Year</div>
          </div>
        </div>
      </div>
    );
  };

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
              Fleet <span className="text-sustainable-green">Solutions</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-200 mb-8">
              Transform your business operations with our comprehensive electric fleet solutions. 
              Reduce costs, improve efficiency, and enhance your sustainability profile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary bg-white text-electric-blue hover:bg-gray-100 flex items-center justify-center">
                <Phone className="w-5 h-5 inline mr-2" />
                Schedule Consultation
              </a>
              <a href="https://wa.me/237673039354?text=Hello, I'm interested in downloading the fleet brochure. Please send me the brochure with detailed information about your fleet solutions." target="_blank" rel="noopener noreferrer" className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue flex items-center justify-center">
                Download Fleet Brochure
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fleet Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Industry <span className="gradient-text">Solutions</span>
            </h2>
            <p className="text-xl text-gray-600">Tailored electric fleet solutions for your business</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fleetServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white rounded-xl p-8 shadow-lg cursor-pointer transition-all ${
                  selectedService === service.id ? 'ring-2 ring-electric-blue' : 'card-hover'
                }`}
                onClick={() => setSelectedService(service.id)}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-electric-blue to-sustainable-green rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.name}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-sustainable-green flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
                    <ul className="space-y-1">
                      {service.benefits.slice(0, 3).map((benefit, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <TrendingUp className="w-4 h-4 text-electric-blue flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Calculate Your <span className="gradient-text">Savings</span>
            </h2>
            <p className="text-xl text-gray-600">See how much you can save with electric fleets</p>
          </motion.div>

          <ROICalculator />
        </div>
      </section>

      {/* Fleet Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fleet <span className="gradient-text">Packages</span>
            </h2>
            <p className="text-xl text-gray-600">Comprehensive packages for businesses of all sizes</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fleetPackages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white rounded-xl p-8 shadow-lg ${
                  pkg.popular ? 'ring-2 ring-electric-blue' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-electric-blue text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <div className="text-electric-blue font-semibold mb-2">{pkg.size}</div>
                  <div className="text-gray-600 mb-2">{pkg.price}</div>
                  <div className="text-sm text-gray-500">Setup time: {pkg.setupTime}</div>
                  <div className="text-sm text-sustainable-green font-medium mt-2">
                    Ideal for: {pkg.idealFor}
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-sustainable-green flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/237673039354?text=Hello, I'm interested in the ${pkg.name} for ${pkg.size}. Setup time: ${pkg.setupTime}. Ideal for: ${pkg.idealFor}. Please provide a detailed quote.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-primary flex items-center justify-center"
                >
                  Get Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success <span className="gradient-text">Stories</span>
            </h2>
            <p className="text-xl text-gray-600">Real results from our fleet partners</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{study.company}</h3>
                  <p className="text-sm text-gray-600">{study.industry} • {study.fleetSize}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-sustainable-green">{study.results.fuelSavings}</div>
                    <div className="text-xs text-gray-600">Fuel Savings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-electric-blue">{study.results.costReduction}</div>
                    <div className="text-xs text-gray-600">Cost Reduction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{study.results.efficiency}</div>
                    <div className="text-xs text-gray-600">Efficiency Gain</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-500">{study.results.satisfaction}%</div>
                    <div className="text-xs text-gray-600">Satisfaction</div>
                  </div>
                </div>
                
                <blockquote className="text-gray-700 italic text-sm mb-4">
                  "{study.quote}"
                </blockquote>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fleet Setup <span className="gradient-text">Process</span>
            </h2>
            <p className="text-xl text-gray-600">From consultation to deployment</p>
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
                  <p className="text-gray-600 text-sm mb-2">{step.description}</p>
                  <p className="text-electric-blue text-xs font-medium">{step.duration}</p>
                </motion.div>
              ))}
            </div>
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
              Ready to Transform Your Fleet?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join leading businesses in Cameroon that have already made the switch to electric mobility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary bg-white text-electric-blue hover:bg-gray-100 flex items-center justify-center">
                <Phone className="w-5 h-5 inline mr-2" />
                Schedule Fleet Consultation
              </a>
              <a href="https://wa.me/237673039354?text=Hello, I'm interested in requesting a detailed ROI analysis for my fleet. Please provide information on potential savings and benefits." target="_blank" rel="noopener noreferrer" className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue flex items-center justify-center">
                <BarChart3 className="w-5 h-5 inline mr-2" />
                Request ROI Analysis
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Fleet;
