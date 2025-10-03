"use client";

import { useContext, useState } from "react";
import { CartContext } from "@/components/Context/Cartcontext";
import { Loader2, Trash2 } from "lucide-react";
import Link from "next/link";
import { CartResponse, Product } from './../../../intefaces/Cart';
import toast from "react-hot-toast";


import Checkout from "@/components/Checkout/checkout";


export default function CartPage() {
    const { cartdata, isloading, setCartdata } = useContext(CartContext);

    const [isremoving, setIsremoving] = useState(false)


    async function removecartitem(productId: string) {

        setIsremoving(true)

        const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart/' + productId, {

            method: 'DELETE',

            headers: {

                token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YmRmNjkxYzE1YTViMTQ3MzY5ZjBmYiIsIm5hbWUiOiJIYXplbSBIYW1keSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU3Mjc5ODkwLCJleHAiOjE3NjUwNTU4OTB9.1JqegwtOUWVwN9Ac-kqX6-67b-HiMw-EK9RBJHFFL0Y'
            }
        })

        const data: CartResponse = await response.json();
        console.log(data);

        if (data.status === 'success') {

            toast.success("Product Removed successfuly")

            setCartdata(data)
        }

        setIsremoving(false)
    }

    if (isloading) {
        return (
            <div className="flex justify-center items-center h-40">
                <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
            </div>
        );
    }

    if (!cartdata || cartdata.numOfCartItems === 0) {
        return <p className="text-center mt-10">🛒 Your Cart is Empty</p>;
    }

    return (
        <div className="container mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-6">My Shopping Cart</h2>

            <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full bg-white">
                    <thead className="bg-amber-100">
                        <tr>
                            <th className="p-3 text-left">Product</th>
                            <th className="p-3 text-center">Price</th>
                            <th className="p-3 text-center">Quantity</th>
                            <th className="p-3 text-center">Subtotal</th>
                            <th className="p-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartdata.data?.products?.map((item: any) => (
                            <tr key={item._id} className="border-b">
                                <td className="p-3 flex items-center gap-3">
                                    <img
                                        src={item.product.imageCover}
                                        alt={item.product.title}
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                    <span className="font-medium">{item.product.title}</span>
                                </td>
                                <td className="p-3 text-center">{item.price} EGP</td>
                                <td className="p-3 text-center">{item.count}</td>
                                <td className="p-3 text-center">
                                    {item.price * item.count} EGP
                                </td>
                                <td className="p-3 text-center">
                                    <button onClick={() => removecartitem(item.product.id)} className="text-red-600 hover:text-red-800 cursor-pointer">
                                        <Trash2 />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-6 flex flex-col md:flex-row justify-between items-center bg-amber-50 p-6 rounded-lg shadow gap-4">
                <p className="text-lg font-semibold">
                    Total: {cartdata.data?.totalCartPrice} EGP
                </p>

                <div className="flex gap-4">
                    <Link
                        href="/products"
                        className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
                    >
                        ← Continue Shopping
                    </Link>
                    
                    <Checkout cartId={cartdata?.cartId!} />
                </div>
            </div>
        </div>
    );
}

