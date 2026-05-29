'use client';

import { useState, useEffect } from 'react';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('services');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: '👓',
      title: 'Eyeglasses',
      description: 'High-quality eyeglasses with a wide range of stylish and affordable frames for all ages.',
      features: ['Designer Frames', 'Prescription Lenses', 'Anti-Glare Coating', 'UV Protection']
    },
    {
      icon: '👁️',
      title: 'Eye Check-up',
      description: 'Professional eye examination and vision testing with modern equipment and experienced opticians.',
      features: ['Vision Testing', 'Eye Health Check', 'Prescription Update', 'Expert Consultation']
    },
    {
      icon: '🔍',
      title: 'Contact Lenses',
      description: 'Premium contact lenses for clear vision and comfort with proper fitting and care guidance.',
      features: ['Daily Disposable', 'Monthly Lenses', 'Colored Lenses', 'Proper Fitting']
    },
    {
      icon: '🕶️',
      title: 'Sunglasses',
      description: 'Stylish sunglasses with UV protection and polarized lenses for outdoor activities.',
      features: ['UV Protection', 'Polarized Lenses', 'Fashion Styles', 'Sports Collection']
    },
    {
      icon: '🔧',
      title: 'Frame Repair',
      description: 'Professional frame repair and adjustment services to keep your glasses in perfect condition.',
      features: ['Frame Adjustment', 'Lens Replacement', 'Nose Pad Change', 'Quick Service']
    },
    {
      icon: '📋',
      title: 'Eye Care Consultation',
      description: 'Personalized eye care advice and recommendations for maintaining healthy vision.',
      features: ['Health Guidance', 'Care Tips', 'Follow-up Service', 'Expert Advice']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            OUR SERVICES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Complete Eye Care <span className="text-purple-700">Solutions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive optical services and eye care solutions with modern equipment, 
            experienced professionals, and a wide collection of stylish eyewear.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="text-5xl mb-6 text-center">{service.icon}</div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{service.title}</h3>
              <p className="text-gray-600 mb-6 text-center leading-relaxed">{service.description}</p>
              
              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <span className="w-4 h-4 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center text-xs mr-3">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <div className="mt-6 text-center">
                <a
                  href="tel:+919725041743"
                  className="inline-block bg-purple-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-purple-800 transition-colors"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-700 to-indigo-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Visit Our Optical Shop Today!</h3>
            <p className="text-purple-100 mb-6">
              Experience the best eye care services in Sonepur with our modern equipment and expert consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919725041743"
                className="bg-white text-purple-700 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
              >
                📞 Call: +91 97250 41743
              </a>
              <a
                href="https://wa.me/919725041743"
                className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;