import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8 mb-8">
          {/* About Section */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-4">MyStore</h3>
            <p className="text-sm max-w-xs leading-relaxed">
              Discover the best products for your lifestyle. We are committed to quality and
              customer satisfaction.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/products" className="hover:text-blue-500 transition-colors duration-200">
                Products
              </Link>
              <Link href="/about" className="hover:text-blue-500 transition-colors duration-200">
                About Us
              </Link>
              <Link href="/contact" className="hover:text-blue-500 transition-colors duration-200">
                Contact
              </Link>
              <Link href="/faq" className="hover:text-blue-500 transition-colors duration-200">
                FAQ
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-lg font-semibold text-white mb-4">Legal</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/privacy" className="hover:text-blue-500 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-blue-500 transition-colors duration-200">
                Terms of Service
              </Link>
              <Link href="/shipping" className="hover:text-blue-500 transition-colors duration-200">
                Shipping & Returns
              </Link>
            </nav>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-blue-500 transition-colors duration-200"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-blue-500 transition-colors duration-200"
              >
                <FaTwitter size={24} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-blue-500 transition-colors duration-200"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-blue-500 transition-colors duration-200"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p className="text-center md:text-left mb-4 md:mb-0">
            © {new Date().getFullYear()} MyStore. All rights reserved.
          </p>
          <div className="text-center md:text-right">
            <p>Built with ❤️ by a developer.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
