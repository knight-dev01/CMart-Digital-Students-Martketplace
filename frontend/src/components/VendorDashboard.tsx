'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from './AuthContext';
import { useTheme } from './ThemeContext';
import { NotificationDropdown } from './NotificationDropdown';

export const VendorDashboard = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [activeTab, setActiveTab] = useState('overview');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    // Close sidebar on desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setSidebarOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const menuItems = [
        { id: 'overview', label: 'Overview', icon: '📊' },
        { id: 'products', label: 'Products', icon: '📦' },
        { id: 'orders', label: 'Orders', icon: '🛒' },
        { id: 'analytics', label: 'Analytics', icon: '📈' },
        { id: 'settings', label: 'Settings', icon: '⚙️' },
    ];

    const dashboardStats = [
        { label: 'Total Sales', value: '₦118,750', change: '+12%', icon: '💰' },
        { label: 'Total Orders', value: '342', change: '+8%', icon: '📦' },
        { label: 'Avg Rating', value: '4.9/5', change: '↑0.1', icon: '⭐' },
        { label: 'Active Products', value: '28', change: '+2', icon: '📌' },
    ];

    const recentOrders = [
        { id: '#ORD-1024', product: 'Vintage Denim Jacket', buyer: 'Adegoke', amount: '₦5,000', status: 'Delivered', date: 'Today, 2:45 PM' },
        { id: '#ORD-1023', product: 'Student Essentials Pack', buyer: 'Funmi', amount: '₦12,500', status: 'Processing', date: 'Yesterday' },
        { id: '#ORD-1022', product: 'Laptop Stand (Aluminum)', buyer: 'Tope', amount: '₦8,000', status: 'Delivered', date: 'Mar 08' },
        { id: '#ORD-1021', product: 'Biology Textbook', buyer: 'Sarah', amount: '₦3,500', status: 'Pending', date: 'Mar 07' },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Delivered':
                return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
            case 'Processing':
                return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
            case 'Pending':
                return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300';
            default:
                return 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300';
        }
    };

    const toggleSidebar = () => {
        try {
            // small debug log to confirm the handler runs
            // eslint-disable-next-line no-console
            console.log('toggleSidebar ->', !sidebarOpen);
        } catch (e) {}
        setSidebarOpen((s) => !s);
    };

    return (
        <div className="min-h-screen bg-[var(--background)] transition-colors duration-300 flex flex-col md:flex-row">
            {/* Sidebar */}
            <div className={`fixed md:relative inset-y-0 left-0 z-40 w-64 h-full bg-[var(--card-bg)] border-r border-[var(--border-color)] transition-transform duration-300 flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                {/* Sidebar Header */}
                <div className="p-6 border-b border-[var(--border-color)]">
                    <h2 className="text-lg font-black text-[var(--foreground)]">Vendor Panel</h2>
                    <p className="text-xs text-[var(--text-muted)] mt-1 font-semibold">@{user?.username || 'vendor'}</p>
                </div>

                {/* Sidebar Menu */}
                <nav className="p-4 space-y-2">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActiveTab(item.id);
                                setSidebarOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                                activeTab === item.id
                                    ? 'bg-emerald-600 text-white'
                                    : 'text-[var(--foreground)] hover:bg-[var(--background)]'
                            }`}
                        >
                            <span className="text-lg">{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                {/* Sidebar Footer */}
                <div className="mt-auto p-4 border-t border-[var(--border-color)] bg-[var(--card-bg)]">
                    <Link
                        href="/profile"
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-[var(--border-color)] rounded-lg font-semibold text-sm hover:border-emerald-500 transition-colors"
                    >
                        👤 My Account
                    </Link>
                </div>
            </div>

            {/* Overlay for mobile sidebar */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main Content */}
            <main className="flex-1 w-full">
                {/* Top Bar */}
                <div className="sticky top-0 z-50 bg-[var(--card-bg)] border-b border-[var(--border-color)] px-4 md:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={toggleSidebar}
                            aria-expanded={sidebarOpen}
                            aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                            className="p-2 hover:bg-[var(--background)] rounded-lg transition-colors"
                            title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                        <h1 className="text-2xl font-black text-[var(--foreground)] hidden md:block">Vendor Dashboard</h1>
                    </div>

                    <div className="flex items-center gap-2 md:gap-4">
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

                        {/* Notifications */}
                        <NotificationDropdown />

                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-emerald-600 hover:border-emerald-700 transition-colors flex items-center justify-center bg-emerald-600 text-white font-black text-sm"
                            >
                                {user?.avatar ? (
                                    <img src={user.avatar} alt={user?.username || 'User'} className="w-full h-full object-cover" />
                                ) : (
                                    <span>{user?.username?.charAt(0)?.toUpperCase() || 'U'}</span>
                                )}
                            </button>

                            {profileOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-30"
                                        onClick={() => setProfileOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-2 w-48 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg shadow-lg z-40 overflow-hidden">
                                        {/* Profile Info */}
                                        <div className="px-4 py-3 border-b border-[var(--border-color)]">
                                            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest">Signed in as</p>
                                            <p className="text-sm font-black text-[var(--foreground)] mt-1">@{user?.username || 'vendor'}</p>
                                        </div>

                                        {/* Menu Items */}
                                        <div className="py-2">
                                            <Link
                                                href="/profile"
                                                onClick={() => setProfileOpen(false)}
                                                className="block px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--background)] transition-colors"
                                            >
                                                👤 View Profile
                                            </Link>
                                            <Link
                                                href="/vendor/setup"
                                                onClick={() => setProfileOpen(false)}
                                                className="block px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--background)] transition-colors"
                                            >
                                                🏪 Shop Settings
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    setProfileOpen(false);
                                                    logout();
                                                }}
                                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                                            >
                                                🚪 Logout
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="p-4 md:p-8">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="space-y-8">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                {dashboardStats.map((stat, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-6 hover:border-emerald-500/30 transition-colors"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-sm font-semibold text-[var(--text-muted)]">{stat.label}</h3>
                                            <span className="text-2xl">{stat.icon}</span>
                                        </div>
                                        <p className="text-2xl font-black text-[var(--foreground)] mb-1">{stat.value}</p>
                                        <p className="text-xs font-semibold text-green-600">{stat.change}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Wallet Section */}
                            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg p-6 md:p-8 text-white">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                                    <div>
                                        <p className="text-sm font-semibold opacity-90 mb-1">Available Balance</p>
                                        <p className="text-3xl md:text-4xl font-black mb-4">₦118,750</p>
                                        <p className="text-sm opacity-80">Earnings this month: <span className="font-bold">₦45,200</span></p>
                                    </div>
                                    <button className="px-6 py-3 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                                        Withdraw Funds
                                    </button>
                                </div>
                            </div>

                            {/* Recent Orders */}
                            <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg overflow-hidden">
                                <div className="p-6 border-b border-[var(--border-color)]">
                                    <h2 className="text-lg font-black text-[var(--foreground)]">Recent Orders</h2>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-[var(--border-color)]">
                                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-muted)] uppercase">Order ID</th>
                                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-muted)] uppercase">Product</th>
                                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-muted)] uppercase">Buyer</th>
                                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-muted)] uppercase">Amount</th>
                                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-muted)] uppercase">Status</th>
                                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-muted)] uppercase">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {recentOrders.map((order) => (
                                                <tr key={order.id} className="border-b border-[var(--border-color)] hover:bg-[var(--background)] transition-colors">
                                                    <td className="px-6 py-4 font-semibold text-sm text-emerald-600">{order.id}</td>
                                                    <td className="px-6 py-4 text-sm text-[var(--foreground)]">{order.product}</td>
                                                    <td className="px-6 py-4 text-sm text-[var(--foreground)]">{order.buyer}</td>
                                                    <td className="px-6 py-4 font-semibold text-sm text-[var(--foreground)]">{order.amount}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-[var(--text-muted)]">{order.date}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Products Tab */}
                    {activeTab === 'products' && (
                        <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-6 md:p-8">
                            <h2 className="text-xl font-black text-[var(--foreground)] mb-6">My Products</h2>
                            <p className="text-[var(--text-muted)]">Product management coming soon...</p>
                        </div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === 'orders' && (
                        <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-6 md:p-8">
                            <h2 className="text-xl font-black text-[var(--foreground)] mb-6">Order History</h2>
                            <p className="text-[var(--text-muted)]">Order details coming soon...</p>
                        </div>
                    )}

                    {/* Analytics Tab */}
                    {activeTab === 'analytics' && (
                        <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-6 md:p-8">
                            <h2 className="text-xl font-black text-[var(--foreground)] mb-6">Analytics</h2>
                            <p className="text-[var(--text-muted)]">Analytics dashboard coming soon...</p>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-6 md:p-8">
                            <h2 className="text-xl font-black text-[var(--foreground)] mb-6">Shop Settings</h2>
                            <p className="text-[var(--text-muted)]">Settings coming soon...</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};
