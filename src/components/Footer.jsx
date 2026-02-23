import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* About */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">MyApp</h2>
          <p className="text-sm">
            Building skills that matter. Learn, grow, and succeed with us.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-400">Home</a></li>
            <li><a href="#" className="hover:text-blue-400">About</a></li>
            <li><a href="#" className="hover:text-blue-400">Services</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">📧 support@myapp.com</p>
          <p className="text-sm">📞 +91 98765 43210</p>
          <p className="text-sm">📍 India</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700 text-center py-4 text-sm">
        © 2026 MyApp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
