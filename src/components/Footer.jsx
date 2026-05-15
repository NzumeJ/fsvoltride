import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-electric-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">V</span>
              </div>
              <div>
                <span className="text-xl font-bold">FS VOLTRIDE</span>
                <p className="text-xs text-gray-400">Electric Mobility</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Powering the future of mobility in Cameroon with eco-friendly electric motorcycles and smart transportation solutions.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=61589213505249" target="_blank" rel="noopener noreferrer">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
              <a href="https://twitter.com/fsvoltride" target="_blank" rel="noopener noreferrer">
                <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
              <a href="https://www.instagram.com/fsvoltride/" target="_blank" rel="noopener noreferrer">
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
              <a href="https://www.youtube.com/@FSVoltRide" target="_blank" rel="noopener noreferrer">
                <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
            </div>
          </div> 

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/battery-swap" className="text-gray-400 hover:text-white transition-colors">Battery Swap</Link></li>
              <li><Link to="/work-pay" className="text-gray-400 hover:text-white transition-colors">Work & Pay</Link></li>
              <li><Link to="/fleet" className="text-gray-400 hover:text-white transition-colors">Fleet Solutions</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Electric Motorcycle Sales</li>
              <li className="text-gray-400 text-sm">Battery Swapping</li>
              <li className="text-gray-400 text-sm">GPS Tracking</li>
              <li className="text-gray-400 text-sm">Maintenance & Repair</li>
              <li className="text-gray-400 text-sm">Rental Services</li>
              <li className="text-gray-400 text-sm">Fleet Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-electric-blue" />
                <div>
                  <p className="text-gray-400 text-sm">Douala, Cameroon</p>
                  <p className="text-gray-500 text-xs">Behind Camrail field, Road to IPD </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-electric-blue" />
                <p className="text-gray-400 text-sm">+237 677 987 654</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-electric-blue" />
                <p className="text-gray-400 text-sm">fsvoltride@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 FS VOLTRIDE. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
