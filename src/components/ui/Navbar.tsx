"use client";

import Link from 'next/link';
import { ShoppingCart, Search, Menu } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const Navbar = () => {
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        return scrollY.onChange((latest) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    return (
        <motion.nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
                isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm border-gray-100 py-4" : "bg-transparent py-6"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <Link href="/" className="text-3xl font-extrabold tracking-tighter">
                            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Shop</span>
                            <span className="text-gray-900">Easy</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex flex-1 max-w-md mx-8">
                        <div className="relative w-full group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-200/50 rounded-full leading-5 bg-gray-50/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 sm:text-sm shadow-sm"
                                placeholder="Search for essentials..."
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <Link href="/" className="hidden md:block text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Home</Link>

                        {user ? (
                            <>
                                {user.role === 'ADMIN' && (
                                    <Link href="/admin/add-product" className="hidden md:block text-sm font-medium text-red-600 hover:text-red-700 transition-colors">
                                        Admin Panel
                                    </Link>
                                )}
                                <button
                                    onClick={logout}
                                    className="hidden md:block text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
                                >
                                    Logout ({user.username})
                                </button>
                            </>
                        ) : (
                            <Link href="/login" className="hidden md:block text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                                Login
                            </Link>
                        )}

                        <Link href="/cart" className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors group">
                            <ShoppingCart size={24} className="group-hover:scale-110 transition-transform duration-200" />
                            {cartCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold leading-none text-white bg-indigo-600 rounded-full shadow-lg ring-2 ring-white"
                                >
                                    {cartCount}
                                </motion.span>
                            )}
                        </Link>
                        <button className="md:hidden text-gray-600">
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
