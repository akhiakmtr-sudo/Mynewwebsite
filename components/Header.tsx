import React, { useState } from 'react';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMobileNavClick = (id: string) => {
    handleNavClick(id);
    setIsMenuOpen(false);
  };

  const navLinks: { id: string; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'products', label: 'Our Services' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <>
      <header className="sticky top-0 bg-brand-blue-dark/80 backdrop-blur-sm shadow-md z-30 text-white">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 
              onClick={() => handleNavClick('home')}
              className="text-2xl md:text-3xl font-bold tracking-wider font-serif cursor-pointer text-white transition-opacity duration-300 hover:opacity-80">
              MFS EXPORTS
          </h1>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="text-base font-medium text-white hover:text-brand-accent transition-colors duration-300 ease-in-out relative group py-2"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
              </button>
            ))}
          </nav>
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(true)} aria-label="Open navigation menu">
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        ></div>
      )}

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed inset-y-0 right-0 w-3/4 max-w-sm p-6 transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out z-50 flex flex-col`}
        role="dialog"
        aria-modal="true"
        hidden={!isMenuOpen}
      >
        <div className="flex justify-end items-center mb-8">
            <button onClick={() => setIsMenuOpen(false)} className="bg-brand-blue-dark text-white rounded-full p-2 hover:bg-brand-blue-hover transition-colors duration-200" aria-label="Close navigation menu">
                <CloseIcon />
            </button>
        </div>
        <nav className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleMobileNavClick(link.id)}
              className="w-full text-xl text-left font-semibold bg-brand-blue-dark text-white py-3 px-4 rounded-md hover:bg-brand-blue-hover transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;