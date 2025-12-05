import React from 'react';
import { Leaf, Sprout, Flower } from 'lucide-react';

const FloatingElements = () => {
  return (
    <>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating Leaf 1 */}
        <div className="absolute top-1/4 left-1/4 animate-float" style={{ animationDelay: '0s', animationDuration: '6s' }}>
          <Leaf className="w-8 h-8 text-white/20" />
        </div>
        
        {/* Floating Sprout */}
        <div className="absolute top-1/3 right-1/4 animate-float" style={{ animationDelay: '1s', animationDuration: '7s' }}>
          <Sprout className="w-10 h-10 text-white/20" />
        </div>
        
        {/* Floating Flower */}
        <div className="absolute bottom-1/4 left-1/3 animate-float" style={{ animationDelay: '2s', animationDuration: '8s' }}>
          <Flower className="w-6 h-6 text-white/20" />
        </div>
        
        {/* Floating Leaf 2 */}
        <div className="absolute top-1/2 right-1/3 animate-float" style={{ animationDelay: '0.5s', animationDuration: '6.5s' }}>
          <Leaf className="w-7 h-7 text-white/20 transform rotate-45" />
        </div>
        
        {/* Floating Sprout 2 */}
        <div className="absolute bottom-1/3 right-1/4 animate-float" style={{ animationDelay: '1.5s', animationDuration: '7.5s' }}>
          <Sprout className="w-9 h-9 text-white/20" />
        </div>
      </div>

      {/* Move style to separate style tag - NO JSX ATTRIBUTE */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes float {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(10deg);
            }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `
      }} />
    </>
  );
};

export default FloatingElements;