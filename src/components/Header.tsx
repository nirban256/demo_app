import React from 'react';
import { motion } from 'motion/react';

interface HeaderProps {
  onNavigate: (hash: string) => void;
}

const NAV_LINKS = [
  { label: 'Samples', href: '#samples' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({ onNavigate }: HeaderProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 bg-[#050507]/82 backdrop-blur-[14px] border-b border-[#1d1d25]">
      <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => handleClick(e, '#top')}
          className="font-serif text-[28px] tracking-[-0.02em] text-[#f1f0ee] whitespace-nowrap shrink-0"
        >
          Marrow
        </a>

        <nav aria-label="Primary" className="hidden min-[861px]:block">
          <ul className="flex items-center gap-7 list-none m-0 p-0 text-[#8c8c96] text-[15px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className="hover:text-[#f1f0ee] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <motion.a
          href="#buy"
          onClick={(e) => handleClick(e, '#buy')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.16 }}
          className="inline-flex items-center justify-center h-[38px] px-[18px] rounded-full text-[15px] font-medium bg-[#e8d9b8] text-[#17140d] border border-[#e8d9b8] hover:brightness-110 transition-[filter] whitespace-nowrap shrink-0"
        >
          Buy
        </motion.a>
      </div>
    </header>
  );
}
