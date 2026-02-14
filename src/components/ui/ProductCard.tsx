"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

type Product = {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
};

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!confirm("Are you sure you want to delete this product?")) return;

        setIsDeleting(true);
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`http://localhost:8080/api/products/${product.id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            if (res.ok) {
                window.location.reload(); // Simple reload to refresh list
            } else {
                alert("Failed to delete product");
            }
        } catch (error) {
            console.error("Error deleting product:", error);
            alert("Error deleting product");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
        >
            <Link href={`/products/${product.id}`} className="block relative h-72 overflow-hidden bg-gray-100">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                {user?.role === 'ADMIN' && (
                    <button
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors z-10"
                    >
                        <Trash2 size={20} />
                    </button>
                )}
            </Link>

            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <Link href={`/products/${product.id}`}>
                            <h3 className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition-colors mb-1">{product.name}</h3>
                        </Link>
                        <p className="text-gray-500 text-sm line-clamp-1">{product.description}</p>
                    </div>
                    <span className="text-lg font-bold text-gray-900 bg-gray-50 px-3 py-1 rounded-lg">
                        ${product.price.toFixed(2)}
                    </span>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                    }}
                    className="mt-4 w-full py-3 bg-indigo-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                >
                    <ShoppingBag className="w-5 h-5" /> Add to Cart
                </motion.button>
            </div>
        </motion.div>
    );
};

export default ProductCard;
