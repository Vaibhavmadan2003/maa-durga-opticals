'use client';

import { useState, useEffect } from 'react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-indigo-100 pt-32 pb-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237c3aed' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="mb-6">
              <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                👓 TRUSTED OPTICAL SHOP & EYE CARE CENTER
              </span>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight mb-6">
                <span className="text-purple-700">Maa Durga</span> Opticals
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Trusted optical shop and eye care center in Sonepur, Bihar, offering high-quality eyeglasses, 
                contact lenses, and professional eye check-up services with modern eye testing equipment 
                and a wide range of stylish frames.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-700 text-lg">✓</span>
                </div>
                <span className="text-gray-700 font-medium">5.0 ⭐ Rating</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-700 text-lg">✓</span>
                </div>
                <span className="text-gray-700 font-medium">Modern Equipment</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-700 text-lg">✓</span>
                </div>
                <span className="text-gray-700 font-medium">Expert Eye Care</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-700 text-lg">✓</span>
                </div>
                <span className="text-gray-700 font-medium">Stylish Frames</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+919725041743"
                className="bg-purple-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-800 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-center"
              >
                📞 Call Now: +91 97250 41743
              </a>
              <a
                href="https://wa.me/919725041743"
                className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-center"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right Content */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Main Image */}
              <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-8 shadow-2xl">
                <div className="text-center text-white">
                  <div className="text-8xl mb-4">👓</div>
                  <h3 className="text-2xl font-bold mb-2">Complete Eye Care Solutions</h3>
                  <p className="text-purple-100">Your Vision, Our Priority</p>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">⭐</span>
                  <div>
                    <div className="font-bold text-gray-800">5.0/5</div>
                    <div className="text-xs text-gray-600">43 Reviews</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">👁️</span>
                  <div>
                    <div className="font-bold text-gray-800">Expert</div>
                    <div className="text-xs text-gray-600">Eye Care</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-purple-700 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-purple-700 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;