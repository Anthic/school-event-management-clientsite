import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} School Event Management. All rights
          reserved.
        </p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="/about" className="hover:text-blue-500 text-sm">
            About
          </a>
          <a href="/contact" className="hover:text-blue-500 text-sm">
            Contact
          </a>
          <a href="/privacy" className="hover:text-blue-500 text-sm">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
