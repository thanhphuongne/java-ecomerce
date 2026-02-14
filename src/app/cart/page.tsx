"use client";

import { useCart } from '@/context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col justify-center items-center text-center px-4">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-gray-100 p-8 rounded-full mb-6"
                >
                    <ShoppingBag size={64} className="text-gray-400" />
                </motion.div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet.</p>
                <Link href="/" className="bg-indigo-600 text-white px-8 py-3 rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30 font-medium">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-10">Shopping Cart <span className="text-gray-400 font-normal text-xl ml-2">({cart.length} items)</span></h1>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Cart Items */}
                <div className="lg:w-2/3 space-y-6">
                    <AnimatePresence>
                        {cart.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6"
                            >
                                <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                                </div>

                                <div className="flex-1 w-full text-center sm:text-left">
                                    <Link href={`/products/${item.id}`} className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition-colors mb-1 block">
                                        {item.name}
                                    </Link>
                                    <p className="text-indigo-600 font-medium text-lg mb-4">${item.price.toFixed(2)}</p>

                                    <div className="flex items-center justify-center sm:justify-start space-x-6">
                                        <div className="flex items-center border border-gray-200 rounded-full bg-gray-50">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:text-indigo-600 transition-colors"><Minus size={16} /></button>
                                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:text-indigo-600 transition-colors"><Plus size={16} /></button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors flex items-center space-x-1 text-sm font-medium">
                                            <Trash2 size={18} />
                                            <span>Remove</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="text-right hidden sm:block">
                                    <p className="text-xl font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Order Summary */}
                <div className="lg:w-1/3">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 sticky top-24"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="text-green-600">Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax</span>
                                <span>${(cartTotal * 0.08).toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-6 mb-8">
                            <div className="flex justify-between items-end">
                                <span className="text-lg font-medium text-gray-900">Total</span>
                                <span className="text-3xl font-bold text-indigo-600">${(cartTotal * 1.08).toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => alert("Checkout not implemented yet")}
                            className="w-full bg-indigo-600 text-white py-4 rounded-xl hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-indigo-500/30 flex items-center justify-center space-x-2 font-bold text-lg"
                        >
                            <span>Checkout</span>
                            <ArrowRight size={20} />
                        </button>

                        <div className="mt-6 flex items-center justify-center space-x-2 text-gray-400 text-sm">
                            <ShieldCheck size={16} />
                            <span>Secure Checkout</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
