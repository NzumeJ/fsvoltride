import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Battery, 
  Gauge, 
  Clock,
  MapPin,
  DollarSign,
  CheckCircle,
  Star,
  ShoppingCart,
  Phone
} from 'lucide-react';
import BikeShowcase from '../components/BikeShowcase';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const motorcycles = [
    {
      id: 1,
      name: "Voltride Urban Pro",
      category: "urban",
      price: 450000,
      image: "/api/placeholder/400/300",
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
      workPayAvailable: true
    },
    {
      id: 2,
      name: "Voltride Cargo Master",
      category: "cargo",
      price: 650000,
      image: "/api/placeholder/400/300",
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
      workPayAvailable: true
    },
    {
      id: 3,
      name: "Voltride Sport X",
      category: "sport",
      price: 550000,
      image: "/api/placeholder/400/300",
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
      workPayAvailable: false
    },
    {
      id: 4,
      name: "Voltride Eco Basic",
      category: "basic",
      price: 350000,
      image: "/api/placeholder/400/300",
      specs: {
        range: "60 km",
        speed: "40 km/h",
        battery: "48V 25Ah",
        charging: "1.5 hours",
        motor: "1500W"
      },
      features: [
        "Simple design",
        "Lightweight",
        "Easy maintenance",
        "Basic display",
        "Comfortable seat",
        "Affordable price"
      ],
      popular: false,
      workPayAvailable: true
    }
  ];

  const batteries = [
    {
      id: 1,
      name: "Voltride Battery 48V 25Ah",
      price: 120000,
      type: "lithium",
      compatible: ["Voltride Eco Basic"],
      specs: {
        voltage: "48V",
        capacity: "25Ah",
        weight: "8 kg",
        lifespan: "1500 cycles",
        warranty: "2 years"
      },
      features: [
        "Lithium-ion technology",
        "Fast charging",
        "Lightweight design",
        "Built-in BMS",
        "Temperature protection",
        "Easy swap system"
      ]
    },
    {
      id: 2,
      name: "Voltride Battery 60V 30Ah",
      price: 180000,
      type: "lithium",
      compatible: ["Voltride Urban Pro"],
      specs: {
        voltage: "60V",
        capacity: "30Ah",
        weight: "12 kg",
        lifespan: "2000 cycles",
        warranty: "3 years"
      },
      features: [
        "High capacity",
        "Extended range",
        "Quick charge",
        "Smart BMS",
        "Water resistant",
        "Durable casing"
      ]
    },
    {
      id: 3,
      name: "Voltride Battery 72V 40Ah",
      price: 250000,
      type: "lithium",
      compatible: ["Voltride Cargo Master", "Voltride Sport X"],
      specs: {
        voltage: "72V",
        capacity: "40Ah",
        weight: "15 kg",
        lifespan: "2500 cycles",
        warranty: "3 years"
      },
      features: [
        "Premium performance",
        "Maximum range",
        "Heavy-duty",
        "Advanced BMS",
        "All-weather protection",
        "Professional grade"
      ]
    }
  ];

  const accessories = [
    {
      id: 1,
      name: "Charger Set",
      price: 35000,
      description: "Fast charger for all Voltride batteries",
      image: "/api/placeholder/200/200"
    },
    {
      id: 2,
      name: "Helmet",
      price: 15000,
      description: "Safety certified helmet with visor",
      image: "/api/placeholder/200/200"
    },
    {
      id: 3,
      name: "Rain Cover",
      price: 10000,
      description: "Waterproof cover for all models",
      image: "/api/placeholder/200/200"
    },
    {
      id: 4,
      name: "Phone Mount",
      price: 8000,
      description: "Universal phone holder with charging",
      image: "/api/placeholder/200/200"
    }
  ];

  const filteredMotorcycles = selectedCategory === 'all' 
    ? motorcycles 
    : motorcycles.filter(moto => moto.category === selectedCategory);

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
              Our <span className="text-sustainable-green">Products</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-200">
              Discover our range of electric motorcycles, batteries, and accessories designed for Cameroon's roads.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Bike Showcase */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured <span className="gradient-text">Motorcycle</span>
            </h2>
            <p className="text-xl text-gray-600">Experience our flagship model in 3D</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <BikeShowcase 
                bike={motorcycles[0]}
                size="xlarge"
                autoRotate={true}
                showControls={true}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{motorcycles[0].name}</h3>
                  <p className="text-lg text-gray-600">Our most popular urban electric motorcycle, perfect for daily commuting in Cameroon's cities.</p>
                </div>

                <div className="flex items-baseline space-x-4">
                  <span className="text-4xl font-bold text-electric-blue">
                    {motorcycles[0].price.toLocaleString()} FCFA
                  </span>
                  {motorcycles[0].workPayAvailable && (
                    <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full font-medium">
                      Work & Pay Available
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center space-x-2 mb-1">
                      <Gauge className="w-5 h-5 text-electric-blue" />
                      <span className="text-sm font-medium text-gray-600">Top Speed</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900">{motorcycles[0].specs.speed}</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center space-x-2 mb-1">
                      <MapPin className="w-5 h-5 text-electric-blue" />
                      <span className="text-sm font-medium text-gray-600">Range</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900">{motorcycles[0].specs.range}</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center space-x-2 mb-1">
                      <Battery className="w-5 h-5 text-electric-blue" />
                      <span className="text-sm font-medium text-gray-600">Battery</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900">{motorcycles[0].specs.battery}</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock className="w-5 h-5 text-electric-blue" />
                      <span className="text-sm font-medium text-gray-600">Charging</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900">{motorcycles[0].specs.charging}</div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <a href="tel:+237673039354" className="flex-1 btn-primary flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 inline mr-2" />
                    Buy Now
                  </a>
                  <a href="https://wa.me/237673039354?text=Hello, I'm interested in scheduling a test ride for the Voltride Urban Pro." target="_blank" rel="noopener noreferrer" className="flex-1 btn-secondary flex items-center justify-center">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Schedule Test Ride
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* All Electric Motorcycles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              All Electric <span className="gradient-text">Motorcycles</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">Choose the perfect ride for your needs</p>
            
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4">
              {['all', 'urban', 'cargo', 'sport', 'basic'].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-electric-blue text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredMotorcycles.map((motorcycle, index) => (
              <motion.div
                key={motorcycle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                  {/* 3D Bike Display */}
                  <div className="flex items-center justify-center">
                    <BikeShowcase 
                      bike={motorcycle}
                      size="medium"
                      autoRotate={false}
                      showControls={false}
                    />
                  </div>
                  
                  {/* Bike Info */}
                  <div className="flex flex-col justify-between">
                    <div>
                      {motorcycle.popular && (
                        <div className="bg-sustainable-green text-white text-center py-2 text-sm font-semibold rounded-lg mb-3">
                          Most Popular
                        </div>
                      )}
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{motorcycle.name}</h3>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-2xl font-bold text-electric-blue">
                          {motorcycle.price.toLocaleString()} FCFA
                        </div>
                        {motorcycle.workPayAvailable && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            Work & Pay Available
                          </span>
                        )}
                      </div>

                      {/* Specs */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="flex items-center space-x-2 text-sm">
                          <Gauge className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">{motorcycle.specs.speed}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">{motorcycle.specs.range}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Battery className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">{motorcycle.specs.battery}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">{motorcycle.specs.charging}</span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mb-4">
                        <div className="text-sm font-semibold text-gray-700 mb-2">Key Features:</div>
                        <div className="space-y-1">
                          {motorcycle.features.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-xs text-gray-600">
                              <CheckCircle className="w-3 h-3 text-sustainable-green" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-3">
                      <a href="tel:+237673039354" className="flex-1 btn-primary text-sm flex items-center justify-center">
                        <ShoppingCart className="w-4 h-4 inline mr-2" />
                        Buy Now
                      </a>
                      <a href={`https://wa.me/237673039354?text=Hello, I'm interested in the ${motorcycle.name}. Can you provide more information?`} target="_blank" rel="noopener noreferrer" className="flex-1 btn-secondary text-sm flex items-center justify-center">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Inquire
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Batteries */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Premium <span className="gradient-text">Batteries</span>
            </h2>
            <p className="text-xl text-gray-600">High-performance lithium batteries for extended range</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {batteries.map((battery, index) => (
              <motion.div
                key={battery.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg card-hover"
              >
                <div className="bg-gradient-to-br from-electric-blue to-sustainable-green rounded-lg h-32 mb-4 flex items-center justify-center">
                  <Battery className="w-16 h-16 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{battery.name}</h3>
                
                <div className="text-2xl font-bold text-electric-blue mb-4">
                  {battery.price.toLocaleString()} FCFA
                </div>

                {/* Specs */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Voltage:</span>
                    <span className="font-medium">{battery.specs.voltage}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Capacity:</span>
                    <span className="font-medium">{battery.specs.capacity}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Weight:</span>
                    <span className="font-medium">{battery.specs.weight}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Lifespan:</span>
                    <span className="font-medium">{battery.specs.lifespan}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Warranty:</span>
                    <span className="font-medium">{battery.specs.warranty}</span>
                  </div>
                </div>

                <a href={`https://wa.me/237673039354?text=Hello, I'm interested in ordering the ${battery.name}.`} target="_blank" rel="noopener noreferrer" className="w-full btn-primary flex items-center justify-center">
                Order Battery
              </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Essential <span className="gradient-text">Accessories</span>
            </h2>
            <p className="text-xl text-gray-600">Everything you need for the perfect ride</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {accessories.map((accessory, index) => (
              <motion.div
                key={accessory.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 text-center card-hover"
              >
                <div className="bg-white rounded-lg h-24 mb-4 flex items-center justify-center">
                  <div className="w-12 h-12 bg-electric-blue rounded-lg"></div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{accessory.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{accessory.description}</p>
                <div className="text-lg font-bold text-electric-blue mb-3">
                  {accessory.price.toLocaleString()} FCFA
                </div>
                <a href={`https://wa.me/237673039354?text=Hello, I'm interested in the ${accessory.name}.`} target="_blank" rel="noopener noreferrer" className="w-full btn-secondary text-sm flex items-center justify-center">
                Add to Cart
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
              Ready to Own Your Electric Motorcycle?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Visit our showroom in Douala or contact us for a test ride. Flexible payment options available!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/237673039354?text=Hello, I'd like to schedule a test ride for an electric motorcycle." target="_blank" rel="noopener noreferrer" className="btn-primary bg-white text-electric-blue hover:bg-gray-100 flex items-center justify-center">
                Schedule Test Ride
              </a>
              <a href="tel:+237673039354" className="btn-secondary border-white text-white hover:bg-white hover:text-electric-blue flex items-center justify-center">
                Download Brochure
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
