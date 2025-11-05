'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBagIcon, UserIcon, MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const pathname = usePathname()

  const navigation = [
    {
      name: 'SHOP',
      href: '/shop',
      children: [
        { name: 'NEW ARRIVALS', href: '/shop?filter=new' },
        { name: 'BESTSELLERS', href: '/shop?filter=bestsellers' },
        { name: 'ESSENTIALS', href: '/shop?filter=essentials' },
        { name: 'BACK IN STOCK', href: '/shop?filter=back-in-stock' },
        { name: 'ALL PRODUCTS', href: '/shop' },
        { name: 'GIFT CARD', href: '/gift-card' },
        { name: 'LAST UNITS', href: '/shop?filter=last-units' },
      ]
    },
    {
      name: 'CREATORS',
      href: '/creators',
      children: [
        { name: 'ARTISTS', href: '/creators?type=artists' },
        { name: 'INFLUENCERS', href: '/creators?type=influencers' },
        { name: 'DESIGNERS', href: '/creators?type=designers' },
        { name: 'MUSICIANS', href: '/creators?type=musicians' },
        { name: 'ALL CREATORS', href: '/creators' },
      ]
    },
    {
      name: 'CRYPTOCREATOR',
      href: '/crypto-creator',
      children: [
        { name: 'OVERVIEW', href: '/crypto-creator' },
        { name: 'DeFi DASHBOARD', href: '/crypto-creator/defi' },
        { name: 'NFT MARKETPLACE', href: '/crypto-creator/nft-marketplace' },
        { name: 'GOVERNANCE', href: '/crypto-creator/governance' },
        { name: 'WALLET', href: '/crypto-creator/wallet' },
        { name: 'CREATOR HUB', href: '/crypto-creator/creator-hub' },
        { name: 'COMPETITORS', href: '/crypto-creator/competitors' },
      ]
    },
    { name: 'ABOUT', href: '/about' },
  ]

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
      {/* Top bar */}
      <div className="cold-culture-bg text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <span className="font-medium tracking-wide">FREE SHIPPING ON ORDERS OVER €80</span>
              <span className="text-gray-400">•</span>
              <span className="font-medium tracking-wide">EXPRESS 24/48 HOURS DELIVERY</span>
            </div>
            <div className="flex items-center space-x-6">
              <span className="font-medium tracking-wide">EASY RETURNS</span>
              <span className="text-gray-400">•</span>
              <span className="font-medium tracking-wide">MULTIPLE PAYMENT METHODS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <span className="text-3xl font-bold font-secondary tracking-wider group-hover:text-gray-600 transition-colors duration-300">
              VANTELHEART
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center space-x-10">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className={`nav-link text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:text-gray-600 ${
                    pathname === item.href ? 'text-black border-b-2 border-black' : 'text-gray-700'
                  }`}
                >
                  {item.name}
                </Link>
                {item.children && (
                  <div className="absolute top-full left-0 w-72 bg-white/95 backdrop-blur-md border border-gray-200/50 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 rounded-lg overflow-hidden">
                    <div className="py-6">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-6">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-3 text-gray-600 hover:text-black transition-colors duration-300 hover:bg-gray-100 rounded-full"
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>

            {/* User account */}
            <Link href="/profile" className="p-3 text-gray-600 hover:text-black transition-colors duration-300 hover:bg-gray-100 rounded-full">
              <UserIcon className="h-5 w-5" />
            </Link>

            {/* Shopping cart */}
            <Link href="/cart" className="p-3 text-gray-600 hover:text-black transition-colors duration-300 hover:bg-gray-100 rounded-full relative">
              <ShoppingBagIcon className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-black text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                0
              </span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-2 space-y-1">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className="block px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {item.children && (
                  <div className="pl-4 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className="block px-3 py-1 text-sm text-gray-600 hover:bg-gray-50"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search overlay */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-2xl z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-lg"
                autoFocus
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}