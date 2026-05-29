'use client';

import { useState, useEffect } from 'react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('contact');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const message = `Hi! I'm interested in your optical services.
    
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Service: ${formData.service}
Message: ${formData.message}`;
    
    const whatsappUrl = `https://wa.me/919725041743?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            CONTACT US
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Visit Our <span className="text-purple-700">Optical Shop</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready for an eye check-up or looking for new glasses? Visit Maa Durga Opticals 
            for the best optical services and eye care in Sonepur, Bihar.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Book an Appointment</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Your email address"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Service Required *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Select a service</option>
                    <option value="Eye Check-up">Eye Check-up</option>
                    <option value="Eyeglasses">Eyeglasses</option>
                    <option value="Contact Lenses">Contact Lenses</option>
                    <option value="Sunglasses">Sunglasses</option>
                    <option value="Frame Repair">Frame Repair</option>
                    <option value="Eye Care Consultation">Eye Care Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Tell us about your eye care needs..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-purple-700 text-white py-4 rounded-lg font-bold text-lg hover:bg-purple-800 transition-colors"
                >
                  Send Message via WhatsApp 💬
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="bg-gray-50 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-700 text-xl">📞</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Phone Number</h4>
                    <p className="text-gray-600">+91 97250 41743</p>
                    <a href="tel:+919725041743" className="text-purple-700 hover:underline">Call Now</a>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xl">💬</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">WhatsApp</h4>
                    <p className="text-gray-600">+91 97250 41743</p>
                    <a href="https://wa.me/919725041743" className="text-green-600 hover:underline">Chat Now</a>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-700 text-xl">📧</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Email Address</h4>
                    <p className="text-gray-600">kushsingh0009@gmail.com</p>
                    <a href="mailto:kushsingh0009@gmail.com" className="text-purple-700 hover:underline">Send Email</a>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-700 text-xl">📍</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Shop Address</h4>
                    <p className="text-gray-600">Maa Durga Asthan ke Samme</p>
                    <p className="text-gray-600">Govind Chak, Sonepur</p>
                    <p className="text-gray-600">Bihar 841101</p>
                  </div>
                </div>
              </div>

              {/* Rating & Hours */}
              <div className="bg-gradient-to-r from-purple-700 to-indigo-700 rounded-2xl p-6 text-white">
                <h4 className="font-bold text-xl mb-4">Shop Information</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Customer Rating:</span>
                    <span>⭐ 5.0 (43 Reviews)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shop Hours:</span>
                    <span>Open • Closes 6 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Speciality:</span>
                    <span>Eye Care & Opticals</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-white/20 rounded-lg">
                  <p className="text-sm">
                    👓 Your one-stop destination for complete eye care solutions in Sonepur, Bihar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;