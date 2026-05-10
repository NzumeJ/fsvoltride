import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Zap, Battery, Gauge } from 'lucide-react';
import BikeShowcase from './BikeShowcase';

const BikeShowcaseSection = () => {
  const [currentBikeIndex, setCurrentBikeIndex] = useState(0);

  const featuredBikes = [
    {
      id: 1,
      name: "Voltride Urban Pro",
      category: "urban",
      price: 450000,
      specs: {
        range: "80 km",
        speed: "45 km/h",
        battery: "60V 30Ah",
        charging: "2 hours",
        motor: "2000W"
      },
      features: [
        "LED lighting system",
        "Digital display",
        "USB charging port",
        "Disc brakes",
        "Shock absorbers",
        "Storage compartment"
      ],
      popular: true,
      workPayAvailable: true,
      description: "Perfect for urban commuting with advanced features and reliable performance."
    },
    {
      id: 2,
      name: "Voltride Sport X",
      category: "sport",
      price: 550000,
      specs: {
        range: "90 km",
        speed: "60 km/h",
        battery: "72V 35Ah",
        charging: "2.5 hours",
        motor: "2500W"
      },
      features: [
        "Sport design",
        "Aerodynamic body",
        "Performance tires",
        "LED headlights",
        "Digital speedometer",
        "Sport exhaust system"
      ],
      popular: false,
      workPayAvailable: false,
      description: "Experience the thrill of electric performance with our sport model."
    },
    {
      id: 3,
      name: "Voltride Cargo Master",
      category: "cargo",
      price: 650000,
      specs: {
        range: "100 km",
        speed: "50 km/h",
        battery: "72V 40Ah",
        charging: "3 hours",
        motor: "3000W"
      },
      features: [
        "Heavy-duty frame",
        "Large cargo carrier",
        "Enhanced suspension",
        "Side mirrors",
        "Horn system",
        "Tool kit included"
      ],
      popular: false,
      workPayAvailable: true,
      description: "Built for heavy loads and demanding business applications."
    }
  ];

  const currentBike = featuredBikes[currentBikeIndex];

  const nextBike = () => {
    setCurrentBikeIndex((prev) => (prev + 1) % featuredBikes.length);
  };

  const prevBike = () => {
    setCurrentBikeIndex((prev) => (prev - 1 + featuredBikes.length) % featuredBikes.length);
  };

  const goToBike = (index) => {
    setCurrentBikeIndex(index);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Experience Our <span className="gradient-text">Electric Motorcycles</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rotate and explore our bikes in 3D. Click and drag to manually rotate, or use the controls below.
          </p>
        </motion.div>

        {/* Main Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Bike Display */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <BikeShowcase 
              bike={currentBike}
              size="large"
              autoRotate={true}
              showControls={true}
            />
          </motion.div>

          {/* Bike Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="space-y-6">
              {/* Bike Title */}
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-3xl font-bold text-gray-900">{currentBike.name}</h3>
                  {currentBike.popular && (
                    <span className="bg-sustainable-green text-white text-sm px-3 py-1 rounded-full font-medium">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="text-lg text-gray-600">{currentBike.description}</p>
              </div>

              {/* Price */}
              <div className="flex items-baseline space-x-4">
                <span className="text-4xl font-bold text-electric-blue">
                  {currentBike.price.toLocaleString()} FCFA
                </span>
                {currentBike.workPayAvailable && (
                  <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full font-medium">
                    Work & Pay Available
                  </span>
                )}
              </div>

              {/* Key Specs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Gauge className="w-5 h-5 text-electric-blue" />
                    <span className="text-sm font-medium text-gray-600">Top Speed</span>
                  </div>
                  <div className="text-xl font-bold text-gray-900">{currentBike.specs.speed}</div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Zap className="w-5 h-5 text-electric-blue" />
                    <span className="text-sm font-medium text-gray-600">Range</span>
                  </div>
                  <div className="text-xl font-bold text-gray-900">{currentBike.specs.range}</div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Battery className="w-5 h-5 text-electric-blue" />
                    <span className="text-sm font-medium text-gray-600">Battery</span>
                  </div>
                  <div className="text-xl font-bold text-gray-900">{currentBike.specs.battery}</div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Star className="w-5 h-5 text-electric-blue" />
                    <span className="text-sm font-medium text-gray-600">Motor</span>
                  </div>
                  <div className="text-xl font-bold text-gray-900">{currentBike.specs.motor}</div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentBike.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-sustainable-green rounded-full"></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary flex-1">
                  Buy Now
                </button>
                <button className="btn-secondary flex-1">
                  Schedule Test Ride
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bike Navigation */}
        <div className="flex items-center justify-center space-x-6">
          <button
            onClick={prevBike}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
            aria-label="Previous bike"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <div className="flex space-x-2">
            {featuredBikes.map((_, index) => (
              <button
                key={index}
                onClick={() => goToBike(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentBikeIndex
                    ? 'bg-electric-blue w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to bike ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextBike}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
            aria-label="Next bike"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Additional Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          <div className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-100">
            <div className="w-16 h-16 bg-electric-blue rounded-full flex items-center justify-center text-white mx-auto mb-4">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Torque</h3>
            <p className="text-gray-600">Experience immediate acceleration with our electric motors</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-100">
            <div className="w-16 h-16 bg-sustainable-green rounded-full flex items-center justify-center text-white mx-auto mb-4">
              <Battery className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Swapping</h3>
            <p className="text-gray-600">2-minute battery swaps at our network of stations</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-100">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Features</h3>
            <p className="text-gray-600">GPS tracking, digital displays, and mobile connectivity</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BikeShowcaseSection;
