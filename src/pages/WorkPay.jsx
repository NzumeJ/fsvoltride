import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  Calendar, 
  CheckCircle,
  Users,
  Shield,
  Clock,
  Phone,
  Calculator,
  FileText,
  ArrowRight,
  Star
} from 'lucide-react';

const WorkPay = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard');

  const plans = [
    {
      id: 'basic',
      name: 'Basic Rider Plan',
      downPayment: 50000,
      monthlyPayment: 35000,
      duration: 12,
      totalCost: 470000,
      motorcyclePrice: 350000,
      targetAudience: 'Individual riders, delivery personnel',
      features: [
        'Low down payment',
        '12-month payment term',
        'Basic insurance included',
        'Monthly payment flexibility',
        'Standard maintenance support',
        'GPS tracking included'
      ],
      popular: true
    },
    {
      id: 'professional',
      name: 'Professional Plan',
      downPayment: 100000,
      monthlyPayment: 45000,
      duration: 12,
      totalCost: 640000,
      motorcyclePrice: 550000,
      targetAudience: 'Professional delivery riders, taxi operators',
      features: [
        'Moderate down payment',
        '12-month payment term',
        'Comprehensive insurance',
        'Priority maintenance',
        'Advanced GPS tracking',
        'Roadside assistance',
        'Business registration support'
      ],
      popular: false
    },
    {
      id: 'enterprise',
      name: 'Enterprise Fleet Plan',
      downPayment: 300000,
      monthlyPayment: 120000,
      duration: 12,
      totalCost: 1740000,
      motorcyclePrice: 1500000,
      targetAudience: 'Businesses, fleet operators, logistics companies',
      features: [
        'Bulk down payment',
        'Flexible payment terms',
        'Fleet insurance coverage',
        'Dedicated account manager',
        'Advanced fleet management',
        'Custom maintenance schedule',
        'Driver training programs',
        'Volume discounts'
      ],
      popular: false
    }
  ];

  const requirements = [
    {
      category: 'Basic Requirements',
      items: [
        'Valid national ID or passport',
        'Cameroon residence proof',
        'Minimum age: 21 years',
        'Valid driver\'s license (Category A)',
        'Two passport photographs'
      ]
    },
    {
      category: 'Financial Requirements',
      items: [
        'Proof of income (pay slips, bank statements)',
        'Guarantor information',
        'Down payment capability',
        'Monthly payment commitment proof'
      ]
    },
    {
      category: 'Business Requirements (for fleet)',
      items: [
        'Business registration certificate',
        'Tax identification number',
        'Bank account details',
        'Fleet management plan'
      ]
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Application",
      description: "Submit your application with required documents",
      duration: "1 day"
    },
    {
      step: "2",
      title: "Verification",
      description: "Our team reviews and verifies your application",
      duration: "2-3 days"
    },
    {
      step: "3",
      title: "Approval",
      description: "Receive approval and payment plan details",
      duration: "1 day"
    },
    {
      step: "4",
      title: "Down Payment",
      description: "Pay the required down payment",
      duration: "1 day"
    },
    {
      step: "5",
      title: "Delivery",
      description: "Receive your motorcycle and start earning",
      duration: "1-2 days"
    }
  ];

  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Low Initial Cost",
      description: "Start with as little as 50,000 FCFA down payment"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Quick Setup",
      description: "Complete process in under 7 days"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Insurance Included",
      description: "Comprehensive insurance coverage included"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Support System",
      description: "24/7 customer support and roadside assistance"
    }
  ];

  const testimonials = [
    {
      name: "Jean-Pierre M.",
      role: "Delivery Rider",
      content: "The Work & Pay program changed my life. I started earning immediately while paying for my motorcycle. Best decision ever!",
      rating: 5
    },
    {
      name: "Marie T.",
      role: "Food Delivery",
      content: "With just 50,000 FCFA down payment, I got my electric motorcycle and now earn 3x more than before.",
      rating: 5
    },
    {
      name: "Logistics Co.",
      role: "Fleet Owner",
      content: "We built our entire delivery fleet through their enterprise plan. Excellent service and support!",
      rating: 5
    }
  ];

  const calculateMonthlyEarnings = () => {
    const dailyEarnings = 15000; // Average daily earnings for delivery rider
    const monthlyDays = 26; // Working days per month
    const fuelSavings = 70000; // Monthly fuel savings with electric motorcycle
    const maintenanceSavings = 20000; // Monthly maintenance savings
    
    return {
      gross: dailyEarnings * monthlyDays,
      fuel: fuelSavings,
      maintenance: maintenanceSavings,
      total: (dailyEarnings * monthlyDays) + fuelSavings + maintenanceSavings
    };
  };

  const earnings = calculateMonthlyEarnings();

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
              Work & <span className="text-sustainable-green">Pay Program</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-200 mb-8">
              Start earning immediately with our flexible payment plans. Get your electric motorcycle 
              with low down payment and pay as you earn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/237673039354?text=Hello, I'm interested in applying for the Work & Pay program. Please provide me with the application details." target="_blank" rel="noopener noreferrer" className="btn-primary bg-white text-electric-blue hover:bg-gray-100 flex items-center justify-center">
                <FileText className="w-5 h-5 inline mr-2" />
                Apply Now
              </a>
              <a href="tel:+237673039354" className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue flex items-center justify-center">
                <Phone className="w-5 h-5 inline mr-2" />
                Call: +237 6 73 03 93 54
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Earnings Calculator */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your <span className="gradient-text">Earning Potential</span>
            </h2>
            <p className="text-xl text-gray-600">See how much you can earn with an electric motorcycle</p>
          </motion.div>

          <div className="bg-gradient-to-r from-electric-blue to-sustainable-green rounded-2xl p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  {earnings.gross.toLocaleString()} FCFA
                </div>
                <div className="text-sm opacity-90">Monthly Gross Earnings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  {earnings.fuel.toLocaleString()} FCFA
                </div>
                <div className="text-sm opacity-90">Monthly Fuel Savings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  {earnings.maintenance.toLocaleString()} FCFA
                </div>
                <div className="text-sm opacity-90">Maintenance Savings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  {earnings.total.toLocaleString()} FCFA
                </div>
                <div className="text-sm opacity-90">Total Monthly Benefits</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Plans */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Flexible <span className="gradient-text">Payment Plans</span>
            </h2>
            <p className="text-xl text-gray-600">Choose the plan that fits your budget and needs</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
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
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{plan.targetAudience}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Down Payment:</span>
                      <span className="font-bold text-electric-blue">
                        {plan.downPayment.toLocaleString()} FCFA
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Monthly Payment:</span>
                      <span className="font-bold text-electric-blue">
                        {plan.monthlyPayment.toLocaleString()} FCFA
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-bold">{plan.duration} months</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Cost:</span>
                      <span className="font-bold text-sustainable-green">
                        {plan.totalCost.toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-sustainable-green flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/237673039354?text=Hello, I'm interested in the ${plan.name}. Down payment: ${plan.downPayment.toLocaleString()} FCFA, Monthly payment: ${plan.monthlyPayment.toLocaleString()} FCFA for ${plan.duration} months. Total cost: ${plan.totalCost.toLocaleString()} FCFA. Please provide more information.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center ${
                    plan.popular
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Choose This Plan'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Application <span className="gradient-text">Requirements</span>
            </h2>
            <p className="text-xl text-gray-600">What you need to get started</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {requirements.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{category.category}</h3>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-sustainable-green flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Application <span className="gradient-text">Process</span>
            </h2>
            <p className="text-xl text-gray-600">Get your motorcycle in 5 simple steps</p>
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
              Why Choose <span className="gradient-text">Work & Pay?</span>
            </h2>
            <p className="text-xl text-gray-600">Benefits that make a difference</p>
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
              Success <span className="gradient-text">Stories</span>
            </h2>
            <p className="text-xl text-gray-600">Real riders, real results</p>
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
              Ready to Start Earning?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of riders who have transformed their income with our Work & Pay program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/237673039354?text=Hello, I'm ready to apply for the Work & Pay program online. Please guide me through the application process." target="_blank" rel="noopener noreferrer" className="btn-primary bg-white text-electric-blue hover:bg-gray-100 flex items-center justify-center">
                <FileText className="w-5 h-5 inline mr-2" />
                Apply Online Now
              </a>
              <a href="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue flex items-center justify-center">
                <Phone className="w-5 h-5 inline mr-2" />
                Schedule Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WorkPay;
