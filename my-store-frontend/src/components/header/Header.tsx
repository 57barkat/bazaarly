'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { useRouter, usePathname } from 'next/navigation';
import { logout } from '@/features/auth/authSlice';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const pathname = usePathname();
  const user = useSelector((state: RootState) => state.auth.user);

  // Close the mobile menu when the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      router.replace('/login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const links = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/checkout', label: 'Checkout' },
    ...(user && user.role === 'admin'
      ? [{ href: '/admin/dashboard', label: 'Admin Dashboard' }]
      : []),
    ...(user && user.role === 'superAdmin'
      ? [{ href: '/superAdmin/dashboard', label: 'Super Admin Dashboard' }]
      : []),
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className="bg-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo/Brand */}
        <Link href="/" className="text-3xl font-extrabold text-blue-600 tracking-wide">
          MyStore
        </Link>

        {user && (
          <>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-lg font-medium transition-colors duration-200 ease-in-out ${
                    isActive(link.href)
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right-side Icons & Buttons */}
            <div className="flex items-center space-x-6">
              <Link
                href="/cart"
                className="relative text-gray-800 hover:text-blue-600 transition-colors duration-200"
              >
                <FaShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  3
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="hidden md:block bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Logout
              </button>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="text-gray-800 hover:text-blue-600 transition-colors duration-200 focus:outline-none"
                >
                  {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden ${
          menuOpen ? 'flex' : 'hidden'
        } absolute top-full left-0 w-full bg-white shadow-lg flex-col items-start px-4 pb-4`}
      >
        <nav className="flex flex-col space-y-2 w-full mt-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive(link.href)
                  ? 'bg-blue-100 text-blue-700 font-bold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="w-full mt-4 bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200 focus:outline-none"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
