"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, ArrowLeft, Star, Share2, Heart, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

type Product = {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
};

export default function ProductDetails() {
    const params = useParams();
    const id = params?.id;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        if (!id) return;
        fetch(`http://localhost:8080/api/products/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching product:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-[60vh]">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
    );

    if (!product) return <div className="text-center py-20 text-xl text-gray-500">Product not found</div>;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        >
            <Link href="/" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors group">
                <ArrowLeft className="mr-2 h-5 w-5 transform group-hover:-translate-x-1 transition-transform" />
                Back to Collection
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
                {/* Image Gallery */}
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-3xl overflow-hidden shadow-2xl bg-gray-100 relative aspect-square"
                >
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover"
                    />
                    <div className="absolute top-6 right-6 flex flex-col gap-3">
                        <button className="p-3 bg-white/80 backdrop-blur-md rounded-full hover:bg-white text-gray-600 hover:text-red-500 transition-all shadow-lg hover:scale-110">
                            <Heart size={20} />
                        </button>
                        <button className="p-3 bg-white/80 backdrop-blur-md rounded-full hover:bg-white text-gray-600 hover:text-indigo-500 transition-all shadow-lg hover:scale-110">
                            <Share2 size={20} />
                        </button>
                    </div>
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col justify-start space-y-8"
                >
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <span className="text-sm font-medium text-gray-500">(128 reviews)</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight mb-4">{product.name}</h1>
                        <p className="text-4xl font-bold text-indigo-600 bg-indigo-50 inline-block px-4 py-2 rounded-xl">${product.price.toFixed(2)}</p>
                    </div>

                    <div className="prose prose-lg text-gray-600 border-l-4 border-indigo-200 pl-6">
                        <p className="leading-relaxed">{product.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <Truck className="text-indigo-600" />
                            <div>
                                <h4 className="font-bold text-gray-900 text-sm">Free Shipping</h4>
                                <p className="text-xs text-gray-500">On orders over $100</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <ShieldCheck className="text-indigo-600" />
                            <div>
                                <h4 className="font-bold text-gray-900 text-sm">2 Year Warranty</h4>
                                <p className="text-xs text-gray-500">Full coverage included</p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-8 mt-8">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-3 text-lg font-bold"
                            >
                                <ShoppingBag size={24} />
                                Add to Cart
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="flex-1 px-8 py-4 border-2 border-gray-200 rounded-xl hover:border-gray-900 hover:bg-gray-50 transition-colors text-gray-900 font-bold text-lg"
                            >
                                Buy Now
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
