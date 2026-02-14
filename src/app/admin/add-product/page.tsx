"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AddProductPage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const { user, token } = useAuth();

    useEffect(() => {
        if (!user || user.role !== "ADMIN") {
            router.push("/");
        }
    }, [user, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!name || !description || !price || !imageUrl) {
            setError("Please fill in all fields");
            return;
        }

        try {
            const res = await fetch("http://localhost:8080/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({
                    name,
                    description,
                    price: parseFloat(price),
                    imageUrl,
                }),
            });

            if (!res.ok) {
                throw new Error("Failed to add product");
            }

            router.push("/");
        } catch (err) {
            setError("Error adding product. Please try again.");
        }
    };

    if (!user || user.role !== "ADMIN") {
        return null; // Or a loading spinner
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4 pt-24">
            <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-xl">
                <h2 className="mb-6 text-2xl font-bold text-gray-800">Add New Product</h2>
                {error && (
                    <div className="mb-4 rounded bg-red-100 p-2 text-center text-red-600">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Product Name
                        </label>
                        <input
                            type="text"
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Price
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Image URL
                        </label>
                        <input
                            type="url"
                            className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-green-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
                    >
                        Add Product
                    </button>
                </form>
            </div>
        </div>
    );
}
