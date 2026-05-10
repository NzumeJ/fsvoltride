import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const BackgroundBike = ({ className = "" }) => {
  const [rotation, setRotation] = useState(0);
  const animationRef = useRef(null);

  useEffect(() => {
    const animate = () => {
      setRotation(prev => prev + 0.3);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <div className="relative w-full h-full flex items-center justify-center">
        <div 
          className="relative w-96 h-96 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotation}deg)`,
            opacity: 1.8
          }}
        >
          {/* Bike Silhouette - Front */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'translateZ(80px)' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              {/* Main Frame */}
              <div className="w-56 h-40 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg relative">
                {/* Seat */}
                <div className="absolute top-2 right-10 w-20 h-4 bg-gray-800 rounded"></div>
                {/* Handlebars */}
                <div className="absolute top-0 left-10 w-2 h-16 bg-gray-700 rounded"></div>
                <div className="absolute top-0 left-6 w-16 h-2 bg-gray-700 rounded"></div>
                {/* Wheels */}
                <div className="absolute bottom-0 left-6 w-16 h-16 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                <div className="absolute bottom-0 right-6 w-16 h-16 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                {/* Battery Indicator */}
                <div className="absolute top-10 left-24 w-10 h-4 bg-green-500 rounded animate-pulse"></div>
                {/* Frame Details */}
                <div className="absolute top-8 left-12 right-12 h-1 bg-gray-600"></div>
                <div className="absolute top-12 left-16 right-16 h-1 bg-gray-600"></div>
              </div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-blue-400 opacity-30 blur-2xl rounded-lg scale-110"></div>
            </motion.div>
          </div>

          {/* Bike Silhouette - Side */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'rotateY(90deg) translateZ(80px)' }}
          >
            <div className="relative">
              <div className="w-64 h-32 bg-gradient-to-r from-blue-700 to-blue-900 rounded-lg relative">
                {/* Side Profile */}
                <div className="absolute top-2 right-14 w-24 h-3 bg-gray-800 rounded"></div>
                <div className="absolute bottom-0 left-8 w-18 h-18 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                <div className="absolute bottom-0 right-8 w-18 h-18 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                {/* Frame Line */}
                <div className="absolute top-10 left-12 right-12 h-1 bg-gray-600"></div>
              </div>
              <div className="absolute inset-0 bg-blue-400 opacity-30 blur-2xl rounded-lg scale-110"></div>
            </div>
          </div>

          {/* Bike Silhouette - Back */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'rotateY(180deg) translateZ(80px)' }}
          >
            <div className="relative">
              <div className="w-56 h-40 bg-gradient-to-r from-blue-800 to-blue-600 rounded-lg relative">
                <div className="absolute top-2 left-10 w-20 h-4 bg-gray-800 rounded"></div>
                <div className="absolute top-0 right-10 w-2 h-16 bg-gray-700 rounded"></div>
                <div className="absolute top-0 right-6 w-16 h-2 bg-gray-700 rounded"></div>
                <div className="absolute bottom-0 left-6 w-16 h-16 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                <div className="absolute bottom-0 right-6 w-16 h-16 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                <div className="absolute top-10 right-24 w-10 h-4 bg-green-500 rounded animate-pulse"></div>
                <div className="absolute top-8 left-12 right-12 h-1 bg-gray-600"></div>
                <div className="absolute top-12 left-16 right-16 h-1 bg-gray-600"></div>
              </div>
              <div className="absolute inset-0 bg-blue-400 opacity-30 blur-2xl rounded-lg scale-110"></div>
            </div>
          </div>

          {/* Platform/Stand */}
          <div 
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8"
            style={{ transform: 'translateX(-50%) translateY(32px) rotateX(90deg)' }}
          >
            <div className="w-80 h-80 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full opacity-20"></div>
          </div>
        </div>

        {/* Electric Particles */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-yellow-400 rounded-full blur-md"></div>
          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-blue-400 rounded-full blur-md"></div>
          <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-green-400 rounded-full blur-md"></div>
          <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-purple-400 rounded-full blur-sm"></div>
          <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-orange-400 rounded-full blur-md"></div>
        </motion.div>
      </div>
    </div>
  );
};

export default BackgroundBike;
