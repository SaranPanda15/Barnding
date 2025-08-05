import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-black opacity-90"></div>
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20"></div>
      </div>
      
      <div className="container-custom relative z-10 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white font-primary">
            <span className="text-secondary">Elevate</span> Your Brand Identity
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-white/90 font-secondary">
            Professional branding services to help your business stand out in today's competitive market
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#services" className="btn-primary text-center font-primary">
              Explore Services
            </a>
            <a href="#contact" className="bg-transparent border-2 border-white text-white font-primary font-bold py-2 px-4 rounded hover:bg-white/10 transition-all duration-300 text-center">
              Contact Us
            </a>
          </div>
        </div>
      </div>
      
      {/* Animated shapes */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-20" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FFFFFF" fillOpacity="0.1"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;