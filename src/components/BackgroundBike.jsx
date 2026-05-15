import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import bikeImages from '../config/bikeImages';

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
          {/* Bike Image - Front View */}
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
              <img 
                src={bikeImages.front} 
                alt="Electric Motorcycle Front View"
                className="w-64 h-48 object-contain filter drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
                }}
                onError={(e) => {
                  console.error('Failed to load front image:', bikeImages.front);
                  e.target.style.display = 'none';
                }}
              />
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-blue-400 opacity-20 blur-3xl rounded-lg scale-110"></div>
            </motion.div>
          </div>

          {/* Bike Image - Side View */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'rotateY(90deg) translateZ(80px)' }}
          >
            <div className="relative">
              <img 
                src={bikeImages.side} 
                alt="Electric Motorcycle Side View"
                className="w-72 h-48 object-contain filter drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
                }}
                onError={(e) => {
                  console.error('Failed to load side image:', bikeImages.side);
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-blue-400 opacity-20 blur-3xl rounded-lg scale-110"></div>
            </div>
          </div>

          {/* Bike Image - Back View */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'rotateY(180deg) translateZ(80px)' }}
          >
            <div className="relative">
              <img 
                src={bikeImages.back} 
                alt="Electric Motorcycle Back View"
                className="w-64 h-48 object-contain filter drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
                }}
                onError={(e) => {
                  console.error('Failed to load back image:', bikeImages.back);
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-blue-400 opacity-20 blur-3xl rounded-lg scale-110"></div>
            </div>
          </div>

          {/* Bike Image - 3/4 View */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'rotateY(270deg) translateZ(80px)' }}
          >
            <div className="relative">
              <img 
                src={bikeImages.threeQuarter} 
                alt="Electric Motorcycle 3/4 View"
                className="w-68 h-48 object-contain filter drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
                }}
                onError={(e) => {
                  console.error('Failed to load 3/4 view image:', bikeImages.threeQuarter);
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-blue-400 opacity-20 blur-3xl rounded-lg scale-110"></div>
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
