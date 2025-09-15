'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { useRouter } from 'next/navigation';
import { logout } from '@/features/auth/authSlice';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      router.replace('/login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  return (
    <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center relative">
      <Link href="/" className="text-2xl font-bold text-gray-800">
        MyStore
      </Link>

      {user && (
        <>
          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/products" className="hover:text-blue-600">
              Products
            </Link>
            <Link href="/about" className="hover:text-blue-600">
              About
            </Link>
            <Link href="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </nav>

          {/* Right Side: Cart + Logout + Hamburger */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link href="/cart" className="relative text-gray-800 hover:text-blue-600">
              <FaShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </Link>

            {/* Logout (desktop only) */}
            <button
              onClick={handleLogout}
              className="hidden md:block bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>

            {/* Hamburger (mobile only) */}
            <div className="md:hidden">
              <button onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu (includes logout) */}
          {menuOpen && (
            <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col md:hidden">
              <Link
                href="/products"
                className="px-6 py-3 hover:bg-gray-100 border-b"
                onClick={() => setMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                href="/about"
                className="px-6 py-3 hover:bg-gray-100 border-b"
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 hover:bg-gray-100 border-b"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="px-6 py-3 text-left hover:bg-gray-100 text-red-500 border-t"
              >
                Logout
              </button>
            </div>
          )}
        </>
      )}
    </header>
  );
}
