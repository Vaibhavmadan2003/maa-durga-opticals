'use client';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-700 to-indigo-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">👓</span>
              </div>
              <div>
                <h1 className="text-2xl font-black text-purple-600 tracking-wider font-serif">MAA DURGA</h1>
                <p className="text-sm text-gray-400 font-medium">Opticals</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Maa Durga Opticals is a trusted optical shop and eye care center in Sonepur, Bihar, 
              offering high-quality eyeglasses, contact lenses, and professional eye check-up services 
              with modern eye testing equipment and experienced opticians.
            </p>
            <div className="flex space-x-4">
              <a
                href="tel:+919725041743"
                className="bg-purple-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-purple-800 transition-colors"
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/919725041743"
                className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-300 hover:text-purple-600 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-purple-600 transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-purple-600 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-gray-300">👓 Eyeglasses</span>
              </li>
              <li>
                <span className="text-gray-300">👁️ Eye Check-up</span>
              </li>
              <li>
                <span className="text-gray-300">🔍 Contact Lenses</span>
              </li>
              <li>
                <span className="text-gray-300">🕶️ Sunglasses</span>
              </li>
              <li>
                <span className="text-gray-300">🔧 Frame Repair</span>
              </li>
              <li>
                <span className="text-gray-300">📋 Eye Care Consultation</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-700 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📞</span>
              </div>
              <div>
                <div className="font-semibold">Phone</div>
                <div className="text-gray-400">+91 97250 41743</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-700 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📧</span>
              </div>
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-gray-400">kushsingh0009@gmail.com</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-700 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📍</span>
              </div>
              <div>
                <div className="font-semibold">Location</div>
                <div className="text-gray-400">Sonepur, Bihar</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Maa Durga Opticals. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>👓 Quality Eyewear</span>
              <span>⭐ 5.0 Rating</span>
              <span>👁️ Expert Eye Care</span>
              <span>📍 Sonepur, Bihar</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;