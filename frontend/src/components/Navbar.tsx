'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from './ThemeContext';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { NotificationDropdown } from './NotificationDropdown';

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCampusOpen, setIsCampusOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [selectedCampus, setSelectedCampus] = useState('Trinity University');
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const { handleAuthAction } = useRequireAuth();
    const pathname = usePathname();
    const router = useRouter();

    const isAuthPage = ['/login', '/register'].includes(pathname);
    const isDashboardPage = pathname.startsWith('/vendor/dashboard') || pathname.startsWith('/admin');
    const isLandingPage = pathname === '/' || pathname === '';

    if (isDashboardPage) {
        return null;
    }

    // Sync selected campus with logged-in user university
    React.useEffect(() => {
        if (user && user.university) {
            setSelectedCampus(user.university);
        }
    }, [user]);

    const campuses = ['Trinity University', 'UNILAG', 'OAU', 'UI', 'LASU', 'UNIBEN'];

    return (
        <nav className="sticky top-0 z-50 bg-[var(--background)]/80 backdrop-blur-xl border-b border-[var(--border-color)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Brand */}
                    <div className="flex shrink-0 items-center">
                        <Link href="/" className="flex items-center gap-1.5 sm:gap-2">
                            <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 bg-[var(--foreground)] rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg shadow-[var(--foreground)]/5 transition-transform active:scale-95">
                                <span className="text-[var(--background)] font-black text-lg sm:text-xl">C</span>
                            </div>
                            <span className="text-base sm:text-xl font-black tracking-tighter text-[var(--foreground)] truncate">
                                CMart<span className="text-emerald-500">.</span>
                            </span>
                        </Link>
                    </div>

                    {/* Simplified Navigation for Landing Page */}
                    {isLandingPage ? (
                        <div className="flex items-center gap-2 md:gap-4 ml-auto">
                            {/* Theme Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="p-2 text-[var(--text-muted)] hover:text-[var(--foreground)] transition-all"
                                title={`Toggle ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                            >
                                {theme === 'dark' ? (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 0A9 9 0 115.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                ) : (
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                                )}
                            </button>

                            {!user ? (
                                <>
                                    <Link href="/login" className="hidden sm:block text-sm font-bold text-[var(--foreground)] hover:text-emerald-600 transition-colors">
                                        Sign In
                                    </Link>
                                    <Link href="/register" className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold text-sm hover:bg-emerald-700 transition-colors">
                                        Create Account
                                    </Link>
                                </>
                            ) : (
                                <div className="relative">
                                    <button 
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="flex items-center gap-2"
                                    >
                                        <div className="w-9 h-9 bg-emerald-600 rounded-lg border border-emerald-700 flex items-center justify-center text-white font-black text-sm">
                                            {user.username?.[0].toUpperCase() || 'U'}
                                        </div>
                                    </button>

                                    {isProfileOpen && (
                                        <>
                                            <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)}></div>
                                            <div className="absolute right-0 mt-2 w-48 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg shadow-lg z-20">
                                                <Link 
                                                    href={user.role === 'VENDOR' ? '/vendor/dashboard' : '/profile'}
                                                    onClick={() => setIsProfileOpen(false)}
                                                    className="block px-4 py-3 text-sm font-bold text-[var(--foreground)] hover:bg-[var(--background)] border-b border-[var(--border-color)]"
                                                >
                                                    {user.role === 'VENDOR' ? 'Dashboard' : 'Profile'}
                                                </Link>
                                                <button 
                                                    onClick={() => {
                                                        logout();
                                                        setIsProfileOpen(false);
                                                        window.location.href = '/';
                                                    }}
                                                    className="w-full text-left px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10"
                                                >
                                                    Logout
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Desktop Navigation */}
                            <div className="hidden md:flex items-center space-x-8">
                                <Link href="/" className="text-sm font-bold text-[var(--foreground)] hover:text-emerald-600 transition-colors">Marketplace</Link>
                                <Link href="/shops" className="text-sm font-bold text-[var(--text-muted)] hover:text-[var(--foreground)] transition-colors">Shops</Link>
                            </div>

                            {/* Action Icons */}
                            <div className="flex items-center gap-2 md:gap-4 ml-auto">
                                <button
                                    onClick={toggleTheme}
                                    className="p-2 text-[var(--text-muted)] hover:text-[var(--foreground)] transition-all"
                                >
                                    {theme === 'dark' ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 0A9 9 0 115.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                                    )}
                                </button>

                                {user && user.role !== 'VENDOR' && (
                                    <button onClick={() => handleAuthAction(() => router.push('/cart'))} className="p-2 text-emerald-600 hover:text-emerald-700 transition-colors relative">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                                        {cartCount > 0 && (
                                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-black w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>
                                        )}
                                    </button>
                                )}

                                {user && (
                                    <NotificationDropdown />
                                )}

                                {!user ? (
                                    <>
                                        <Link href="/login" className="hidden sm:block text-sm font-bold text-[var(--foreground)] hover:text-emerald-600 transition-colors">Sign In</Link>
                                        <Link href="/register" className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold text-sm hover:bg-emerald-700 transition-colors">Create Account</Link>
                                    </>
                                ) : (
                                    <div className="relative">
                                        <button 
                                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                                            className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-black text-sm hover:bg-emerald-700 transition-colors"
                                        >
                                            {user.username?.[0].toUpperCase() || 'U'}
                                        </button>

                                        {isProfileOpen && (
                                            <>
                                                <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)}></div>
                                                <div className="absolute right-0 mt-2 w-48 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg shadow-lg z-20">
                                                    <Link 
                                                        href={user.role === 'VENDOR' ? '/vendor/dashboard' : '/profile'}
                                                        onClick={() => setIsProfileOpen(false)}
                                                        className="block px-4 py-3 text-sm font-bold text-[var(--foreground)] hover:bg-[var(--background)] border-b border-[var(--border-color)]"
                                                    >
                                                        {user.role === 'VENDOR' ? 'Dashboard' : 'Profile'}
                                                    </Link>
                                                    <button 
                                                        onClick={() => {
                                                            logout();
                                                            setIsProfileOpen(false);
                                                            window.location.href = '/';
                                                        }}
                                                        className="w-full text-left px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10"
                                                    >
                                                        Logout
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};
