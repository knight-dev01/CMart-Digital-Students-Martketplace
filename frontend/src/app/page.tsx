'use client';

import React from 'react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Product } from '@/types';
import { mockProducts, mockShops } from '@/services/mockData';
import { productService } from '@/services/product';
import Link from 'next/link';

export default function Home() {
  const [products, setProducts] = React.useState<any[]>(mockProducts);
  const [shops, setShops] = React.useState<any[]>(mockShops);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const dbProducts = await productService.getProducts();
        if (dbProducts && dbProducts.length > 0) {
          const mappedProducts = dbProducts.map((p: Product) => ({
            ...p,
            image: p.images && p.images.length > 0 ? p.images[0].image : 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80'
          }));
          setProducts(mappedProducts);
        }

        const dbShops = await productService.getShops();
        if (dbShops && dbShops.length > 0) {
          setShops(dbShops);
        }
      } catch (error) {
        console.error("Failed to fetch marketplace data:", error);
      }
    };
    fetchData();
  }, []);

  const categories = [
    { name: 'Textbooks', badge: '300+ New Today', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=400&h=400' },
    { name: 'Dorm Decor', badge: '30% off Seasonal', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&q=80&w=400&h=400' },
    { name: 'Electronics', badge: 'Certified Refurb', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400&h=400' },
    { name: 'Second Hand', badge: 'Student Deals', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400&h=400' },
  ];

  const topSellers = [
    { id: 1, name: 'Sarah J.', rating: 4.9, sales: 124, specialty: 'Specializes in Tech & Gear', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { id: 2, name: 'Marcus T.', rating: 5.0, sales: 89, specialty: 'Specializes in Engineering Books', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus' },
    { id: 3, name: 'Elena G.', rating: 4.8, sales: 210, specialty: 'Specializes in Dorm Essentials', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
    { id: 4, name: 'Kevin W.', rating: 4.9, sales: 156, specialty: 'Specializes in Photography', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin' },
  ];

  const trustFeatures = [
    {
      icon: '🛡️',
      title: 'Student ID Verification',
      description: 'Only active university students can join. We verify every email and student ID for total peace of mind'
    },
    {
      icon: '📍',
      title: 'Secure Meetup Zones',
      description: 'Trade in designated campus safety zones with high visibility and campus security presence'
    },
    {
      icon: '👥',
      title: 'Peer Support',
      description: 'Our student moderators are available 24/7 to help every interaction remains professional'
    },
  ];

  return (
    <div className="min-h-screen text-[var(--foreground)] font-sans transition-colors duration-300">
      <main className="w-full">

        {/* Hero Section - Split Layout */}
        <section className="w-full px-4 md:px-8 py-12 md:py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left Content */}
              <div className="flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 mb-6 w-fit">
                  <span className="px-3 py-1 bg-emerald-200 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-full uppercase tracking-widest">
                    University Exclusive
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[var(--foreground)] mb-4 leading-tight">
                  Your Campus<br />Marketplace
                </h1>

                <p className="text-base md:text-lg text-[var(--text-muted)] mb-8 leading-relaxed">
                  The safest way to trade textbooks, dorm gear, and electronics with verified peers. Built by students, for students.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <Link
                    href="/shops"
                    className="px-6 py-3 md:py-4 bg-emerald-700 dark:bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-800 dark:hover:bg-emerald-700 transition-colors text-center"
                  >
                    Browse Listings
                  </Link>
                  <Link
                    href="/products/create"
                    className="px-6 py-3 md:py-4 border-2 border-emerald-700 dark:border-emerald-600 text-emerald-700 dark:text-emerald-300 font-bold rounded-full hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors text-center"
                  >
                    Quick Sell
                  </Link>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {shops.slice(0, 3).map((shop) => (
                      <div
                        key={shop.id}
                        className="w-8 h-8 rounded-full border-2 border-[var(--background)] overflow-hidden bg-emerald-600 flex items-center justify-center text-white font-bold text-xs"
                      >
                        <img
                          src={shop.logo || `https://api.dicebear.com/7.x/initials/svg?seed=${shop.shop_name}`}
                          alt={shop.shop_name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    1.2k+ students online now
                  </p>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative hidden md:block">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-3xl blur-2xl opacity-30" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-cyan-400 to-teal-500 p-1">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600&h=500"
                    alt="Campus students community"
                    className="w-full h-auto rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="w-full px-4 md:px-8 py-8 md:py-12 bg-emerald-50 dark:bg-emerald-900/10 border-b border-[var(--border-color)]">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <Link href="/shops" className="flex flex-col items-center justify-center p-4 md:p-6 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg hover:border-emerald-500 hover:shadow-md transition-all group">
                <span className="text-3xl md:text-4xl mb-2">🛍️</span>
                <span className="text-sm md:text-base font-bold text-[var(--foreground)] group-hover:text-emerald-600">Browse Shops</span>
              </Link>
              <Link href="/products/create" className="flex flex-col items-center justify-center p-4 md:p-6 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg hover:border-emerald-500 hover:shadow-md transition-all group">
                <span className="text-3xl md:text-4xl mb-2">📤</span>
                <span className="text-sm md:text-base font-bold text-[var(--foreground)] group-hover:text-emerald-600">Sell Item</span>
              </Link>
              <Link href="/products" className="flex flex-col items-center justify-center p-4 md:p-6 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg hover:border-emerald-500 hover:shadow-md transition-all group">
                <span className="text-3xl md:text-4xl mb-2">🔍</span>
                <span className="text-sm md:text-base font-bold text-[var(--foreground)] group-hover:text-emerald-600">Browse All</span>
              </Link>
              <Link href="/cart" className="flex flex-col items-center justify-center p-4 md:p-6 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg hover:border-emerald-500 hover:shadow-md transition-all group">
                <span className="text-3xl md:text-4xl mb-2">🛒</span>
                <span className="text-sm md:text-base font-bold text-[var(--foreground)] group-hover:text-emerald-600">My Cart</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Top-Rated Sellers */}
        <section className="w-full px-4 md:px-8 py-12 md:py-16 border-b border-[var(--border-color)]">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl md:text-3xl font-black text-[var(--foreground)]">Top-Rated Sellers</h2>
              <Link href="/shops" className="text-emerald-600 font-semibold text-sm hover:text-emerald-700 transition-colors flex items-center gap-1">
                View all <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {topSellers.map((seller) => (
                <div key={seller.id} className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                  <img
                    src={seller.image}
                    alt={seller.name}
                    className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                  />
                  <h3 className="font-bold text-[var(--foreground)] mb-1">{seller.name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-sm font-semibold text-[var(--foreground)]">{seller.rating}</span>
                    <span className="text-xs text-[var(--text-muted)]">({seller.sales} sales)</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mb-4">{seller.specialty}</p>
                  <Link
                    href={`/shops/${seller.id}`}
                    className="w-full px-4 py-2 bg-emerald-200 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold rounded-full text-sm hover:bg-emerald-300 dark:hover:bg-emerald-800/50 transition-colors"
                  >
                    Visit Shop
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Categories */}
        <section className="w-full px-4 md:px-8 py-12 md:py-16 border-b border-[var(--border-color)]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--foreground)] mb-10">Trending Categories</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/products?category=${category.name.toLowerCase()}`}
                  className="group relative h-56 md:h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent flex flex-col justify-between p-4">
                    <span className="text-xs font-bold text-emerald-300 bg-emerald-900/50 px-2 py-1 rounded-full w-fit">
                      {category.badge}
                    </span>
                    <h3 className="text-xl font-bold text-white">{category.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Campus Verified & Secure */}
        <section className="w-full px-4 md:px-8 py-12 md:py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-black text-[var(--foreground)] mb-3">Campus Verified & Secure</h2>
              <p className="text-base text-[var(--text-muted)] max-w-2xl mx-auto">
                We've built the most trusted trading ecosystem in higher education. Every transaction is backed by our safety protocols.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {trustFeatures.map((feature, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-3xl mx-auto mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-lg text-[var(--foreground)] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full px-4 md:px-8 py-12 md:py-16 border-t border-[var(--border-color)] bg-[var(--card-bg)]">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-10">
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest mb-4 text-[var(--foreground)]">Marketplace</h4>
                <ul className="space-y-2">
                  <li><Link href="/shops" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">All Listings</Link></li>
                  <li><Link href="/products?category=textbooks" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Textbooks</Link></li>
                  <li><Link href="/products?category=electronics" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Electronics</Link></li>
                  <li><Link href="/vendor/setup" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Student Vendors</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest mb-4 text-[var(--foreground)]">Safety & Support</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Campus Safety</a></li>
                  <li><a href="#" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Verification Process</a></li>
                  <li><a href="#" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Help Center</a></li>
                  <li><a href="#" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Report a Problem</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest mb-4 text-[var(--foreground)]">Legal</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Academic Calendar</a></li>
                  <li><a href="#" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="text-sm text-[var(--text-muted)] hover:text-emerald-600 transition-colors">Privacy Policy</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest mb-4 text-[var(--foreground)]">CMart</h4>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-3">
                  Empowering students through sustainable, safe, and community-driven commerce on campus.
                </p>
                <div className="flex gap-3">
                  <a href="#" className="text-[var(--text-muted)] hover:text-emerald-600 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
                  </a>
                  <a href="#" className="text-[var(--text-muted)] hover:text-emerald-600 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
                  </a>
                  <a href="#" className="text-[var(--text-muted)] hover:text-emerald-600 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-[var(--border-color)] flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-xs md:text-sm text-[var(--text-muted)]">
                © 2026 CMart Collegiate Marketplace. All rights reserved.
              </p>
              <p className="text-xs md:text-sm text-[var(--text-muted)]">
                University of Excellence Partner
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}


