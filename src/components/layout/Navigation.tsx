'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/studio', label: 'Studio' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between h-20">
        <Link href="/" className="font-serif text-xl sm:text-2xl tracking-[-1.5px] text-[#F4F4F3]">
          STUDIO MONOLITH
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 text-sm tracking-[2px] uppercase">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-[#F4F4F3] ${
                pathname === link.href ? 'text-[#F4F4F3]' : 'text-[#737373]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-[#F4F4F3]"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-[#262626] bg-[#0A0A0A]">
            <div className="px-4 sm:px-8 py-8 flex flex-col gap-6 text-sm tracking-[2px] uppercase">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={pathname === link.href ? 'text-[#F4F4F3]' : 'text-[#737373]'}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
