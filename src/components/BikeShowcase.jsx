import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const BikeShowcase = ({ 
  bike, 
  autoRotate = true, 
  showControls = true,
  className = "",
  size = "medium" 
}) => {
  const [rotation, setRotation] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(autoRotate);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startRotation, setStartRotation] = useState(0);
  const animationRef = useRef(null);
  const containerRef = useRef(null);

  const sizeClasses = {
    small: "w-64 h-64",
    medium: "w-80 h-80", 
    large: "w-96 h-96",
    xlarge: "w-[32rem] h-[32rem]"
  };

  useEffect(() => {
    if (isAutoRotating && !isHovered && !isDragging) {
      const animate = () => {
        setRotation(prev => prev + 0.5);
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAutoRotating, isHovered, isDragging]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setStartRotation(rotation);
    setIsAutoRotating(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    setRotation(startRotation + deltaX * 0.5);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsHovered(false);
  };

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setStartX(touch.clientX);
    setStartRotation(rotation);
    setIsAutoRotating(false);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - startX;
    setRotation(startRotation + deltaX * 0.5);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const rotateLeft = () => {
    setRotation(prev => prev - 45);
  };

  const rotateRight = () => {
    setRotation(prev => prev + 45);
  };

  const toggleAutoRotate = () => {
    setIsAutoRotating(!isAutoRotating);
  };

  return (
    <div className={`relative ${className}`}>
      {/* 3D Bike Display Container */}
      <div 
        ref={containerRef}
        className={`relative ${sizeClasses[size]} mx-auto cursor-grab active:cursor-grabbing`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovered(true)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ perspective: '1000px' }}
      >
        <div 
          className="relative w-full h-full"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotation}deg)`,
            transition: isDragging ? 'none' : 'transform 0.1s ease-out'
          }}
        >
          {/* Bike Silhouette - Front */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'translateZ(100px)' }}
          >
            <div className="relative">
              {/* Bike Body */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Main Frame */}
                <div className="w-48 h-32 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg relative">
                  {/* Seat */}
                  <div className="absolute top-2 right-8 w-16 h-4 bg-gray-800 rounded"></div>
                  {/* Handlebars */}
                  <div className="absolute top-0 left-8 w-2 h-12 bg-gray-700 rounded"></div>
                  <div className="absolute top-0 left-4 w-12 h-2 bg-gray-700 rounded"></div>
                  {/* Wheels */}
                  <div className="absolute bottom-0 left-4 w-12 h-12 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                  <div className="absolute bottom-0 right-4 w-12 h-12 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                  {/* Battery Indicator */}
                  <div className="absolute top-8 left-20 w-8 h-4 bg-green-500 rounded animate-pulse"></div>
                </div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-blue-400 opacity-20 blur-xl rounded-lg scale-110"></div>
              </motion.div>
            </div>
          </div>

          {/* Bike Silhouette - Side */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'rotateY(90deg) translateZ(100px)' }}
          >
            <div className="relative">
              <div className="w-56 h-24 bg-gradient-to-r from-blue-700 to-blue-900 rounded-lg relative">
                {/* Side Profile */}
                <div className="absolute top-2 right-12 w-20 h-3 bg-gray-800 rounded"></div>
                <div className="absolute bottom-0 left-6 w-14 h-14 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                <div className="absolute bottom-0 right-6 w-14 h-14 border-4 border-gray-900 rounded-full bg-gray-200"></div>
              </div>
              <div className="absolute inset-0 bg-blue-400 opacity-20 blur-xl rounded-lg scale-110"></div>
            </div>
          </div>

          {/* Bike Silhouette - Back */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'rotateY(180deg) translateZ(100px)' }}
          >
            <div className="relative">
              <div className="w-48 h-32 bg-gradient-to-r from-blue-800 to-blue-600 rounded-lg relative">
                <div className="absolute top-2 left-8 w-16 h-4 bg-gray-800 rounded"></div>
                <div className="absolute top-0 right-8 w-2 h-12 bg-gray-700 rounded"></div>
                <div className="absolute top-0 right-4 w-12 h-2 bg-gray-700 rounded"></div>
                <div className="absolute bottom-0 left-4 w-12 h-12 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                <div className="absolute bottom-0 right-4 w-12 h-12 border-4 border-gray-900 rounded-full bg-gray-200"></div>
                <div className="absolute top-8 right-20 w-8 h-4 bg-green-500 rounded animate-pulse"></div>
              </div>
              <div className="absolute inset-0 bg-blue-400 opacity-20 blur-xl rounded-lg scale-110"></div>
            </div>
          </div>

          {/* Platform/Stand */}
          <div 
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8"
            style={{ transform: 'translateX(-50%) translateY(32px) rotateX(90deg)' }}
          >
            <div className="w-64 h-64 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full opacity-30"></div>
          </div>
        </div>

        {/* Electric Effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            opacity: isHovered ? [0.3, 0.6, 0.3] : 0.1,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-400 rounded-full blur-sm"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400 rounded-full blur-sm"></div>
          <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-green-400 rounded-full blur-sm"></div>
        </motion.div>
      </div>

      {/* Controls */}
      {showControls && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-16 flex items-center space-x-4 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
          <button
            onClick={rotateLeft}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Rotate left"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          
          <button
            onClick={toggleAutoRotate}
            className="p-2 rounded-full bg-electric-blue hover:bg-blue-600 text-white transition-colors"
            aria-label={isAutoRotating ? "Pause rotation" : "Play rotation"}
          >
            {isAutoRotating ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </button>
          
          <button
            onClick={rotateRight}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Rotate right"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      )}

      {/* Bike Info Overlay */}
      {bike && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute top-0 left-0 right-0 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{bike.name}</h3>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Zap className="w-4 h-4 text-electric-blue" />
              <span>{bike.specs?.speed || '45 km/h'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>{bike.specs?.range || '80 km'}</span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default BikeShowcase;
