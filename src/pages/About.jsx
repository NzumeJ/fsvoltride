import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Lightbulb, 
  Users, 
  Award,
  Globe,
  Heart,
  Zap,
  Shield
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation",
      description: "Pioneering electric mobility solutions tailored for African urban environments"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Sustainability",
      description: "Committed to reducing carbon emissions and creating a greener Cameroon"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Reliability",
      description: "Building durable, dependable vehicles that withstand local conditions"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community",
      description: "Empowering local communities with affordable transportation solutions"
    }
  ];

  const milestones = [
    { year: "2020", title: "Company Founded", description: "FS VOLTRIDE established with a vision for electric mobility in Cameroon" },
    { year: "2021", title: "First Prototype", description: "Developed and tested our first electric motorcycle prototype" },
    { year: "2022", title: "Pilot Launch", description: "Launched pilot program with 50 delivery riders in Douala" },
    { year: "2023", title: "Battery Network", description: "Established first 10 battery swapping stations" },
    { year: "2024", title: "Full Launch", description: "Commercial launch with comprehensive service network" }
  ];

  const team = [
    {
      name: "Jean-Baptiste Fotsing",
      role: "CEO & Founder",
      description: "Visionary leader with 15+ years in automotive and renewable energy"
    },
    {
      name: "Marie Claude Essomba",
      role: "CTO",
      description: "Engineering expert specializing in electric vehicle technology"
    },
    {
      name: "Alain Patrice Tchamba",
      role: "Operations Director",
      description: "Logistics and operations management expert"
    },
    {
      name: "Sophie Bella Nkoulou",
      role: "Customer Experience Lead",
      description: "Passionate about customer service and community engagement"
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
              About <span className="text-sustainable-green">FS VOLTRIDE</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-200">
              Leading Cameroon's electric mobility revolution with innovative, sustainable, and affordable transportation solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Founded in 2020, FS VOLTRIDE emerged from a simple observation: Cameroon's urban centers needed 
                  cleaner, more efficient transportation solutions. With rising fuel costs, increasing traffic congestion, 
                  and growing environmental concerns, our founders saw an opportunity to transform urban mobility.
                </p>
                <p>
                  What started as a small workshop in Douala has grown into Cameroon's leading electric mobility company, 
                  serving thousands of riders and businesses across the country. We're not just selling motorcycles – 
                  we're building an ecosystem that makes electric transportation accessible, reliable, and affordable for everyone.
                </p>
                <p>
                  Our commitment goes beyond business. We're dedicated to creating jobs, reducing carbon emissions, and 
                  contributing to a sustainable future for Cameroon's urban communities.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gray-100 rounded-2xl p-8"
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-electric-blue mb-2">5000+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-sustainable-green mb-2">25+</div>
                  <div className="text-sm text-gray-600">Swap Stations</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-electric-blue mb-2">100+</div>
                  <div className="text-sm text-gray-600">Jobs Created</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-sustainable-green mb-2">70%</div>
                  <div className="text-sm text-gray-600">Fuel Savings</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-electric-blue rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700">
                To revolutionize urban transportation in Cameroon by providing affordable, reliable, and 
                eco-friendly electric mobility solutions that enhance quality of life and protect our environment.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-sustainable-green rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To become Africa's leading electric mobility company, creating sustainable cities where 
                clean transportation is accessible to everyone, everywhere.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Core Values</span>
            </h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-sustainable-green rounded-full flex items-center justify-center text-white mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-xl text-gray-600">Key milestones in our growth story</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-electric-blue"></div>
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-center mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className="w-1/2"></div>
                <div className="w-8 h-8 bg-electric-blue rounded-full border-4 border-white relative z-10"></div>
                <div className="w-1/2 px-8">
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <div className="text-electric-blue font-bold mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="gradient-text">Leadership Team</span>
            </h2>
            <p className="text-xl text-gray-600">The people driving our vision forward</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-32 h-32 bg-gradient-to-br from-electric-blue to-sustainable-green rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <div className="text-electric-blue font-medium mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
