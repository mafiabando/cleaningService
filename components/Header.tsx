'use client';

import Image from 'next/image';
import Link from 'next/link';

export function Header() {
  const menuItems = [
    { label: 'Цены', href: '#prices' },
    { label: 'Фото', href: '/gallery' },
    { label: 'Отзывы', href: '#reviews' },
    { label: 'Блог', href: '#blog' },
    { label: 'Контакты', href: '#contacts' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.jpg"
              alt="Logo"
              width={80}
              height={60}
              className="h-auto"
              priority
            />
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-(--color-primary) transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Phone */}
          <a
            href="tel:+79991338486"
            className="text-(--color-primary) font-bold text-lg hover:text-(--color-primary-dark) transition-colors"
          >
            +7 (999) 133-84-86
          </a>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            aria-label="Открыть меню"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
